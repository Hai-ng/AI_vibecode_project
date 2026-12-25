"use server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { cookieOptions, currentUser, newToken } from "@/lib/auth";
import { demoPay, payMethods } from "@/lib/config";
import { HOURS, LEVELS, SHIPPING, STORES, STYLES } from "@/lib/content";
import { get, run, tx } from "@/lib/db";
import { vnTime } from "@/lib/format";
import { email, Fail, guard, int, phone, pick, type Result, str, tension } from "@/lib/input";
import { expireOrders, mailOrder, orderByToken, placeOrder } from "@/lib/orders";
import { CART, checkVoucher, clearOldCarts, readCart, type Str, type Variant } from "@/lib/shop";

const fresh = () => revalidatePath("/", "layout");
const cartId = async () => (await cookies()).get(CART)?.value ?? "";

export async function addToCart(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    expireOrders();
    const variant = int(fd, "variant", "Phiên bản", 1), qty = int(fd, "qty", "Số lượng", 1, 20);
    const v = get<Variant & { category_id: string }>("SELECT v.*,p.category_id FROM variants v JOIN products p ON p.id=v.product_id WHERE v.id=? AND p.active=1", variant);
    if (!v) throw new Fail("Sản phẩm không còn bán.");
    const racket = v.category_id === "vot", sid = racket ? Number(fd.get("string")) || 0 : 0;
    const s = sid ? get<Str>("SELECT * FROM strings WHERE id=?", sid) : undefined;
    if (sid && !s) throw new Fail("Loại cước không còn bán.");
    const kg = s ? tension(fd) : null, wrap = racket && fd.get("wrap") ? 1 : 0, logo = s && fd.get("logo") ? 1 : 0;
    let id = await cartId();
    if (!id || !get("SELECT 1 FROM carts WHERE id=?", id)) {
      clearOldCarts();
      id = newToken();
      run("INSERT INTO carts(id,updated_at) VALUES(?,?)", id, Date.now());
      (await cookies()).set(CART, id, { ...cookieOptions, maxAge: 60 * 86400 });
    }
    tx(() => {
      const have = get<{ n: number }>("SELECT COALESCE(SUM(qty),0) n FROM cart_items WHERE cart_id=? AND variant_id=?", id, variant)!.n;
      if (have + qty > v.stock) throw new Fail(v.stock ? `Chỉ còn ${v.stock} sản phẩm${have ? `, giỏ của bạn đã có ${have}` : ""}.` : "Phiên bản này đã hết hàng.");
      const same = get<{ id: number }>("SELECT id FROM cart_items WHERE cart_id=? AND variant_id=? AND string_id IS ? AND tension IS ? AND wrap=? AND logo=?", id, variant, s?.id ?? null, kg, wrap, logo);
      if (same) run("UPDATE cart_items SET qty=qty+? WHERE id=?", qty, same.id);
      else run("INSERT INTO cart_items(cart_id,variant_id,qty,string_id,tension,wrap,logo) VALUES(?,?,?,?,?,?,?)", id, variant, qty, s?.id ?? null, kg, wrap, logo);
      run("UPDATE carts SET updated_at=? WHERE id=?", Date.now(), id);
    });
    fresh();
    if (fd.get("go")) redirect("/thanh-toan");
    return { ok: "Đã thêm vào giỏ hàng." };
  });
}
export async function changeItem(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const id = int(fd, "id", "Sản phẩm"), qty = int(fd, "qty", "Số lượng", 0, 20), cart = await cartId();
    if (qty) {
      const r = get<{ stock: number; other: number }>(
        "SELECT v.stock,(SELECT COALESCE(SUM(qty),0) FROM cart_items x WHERE x.cart_id=c.cart_id AND x.variant_id=c.variant_id AND x.id<>c.id) other FROM cart_items c JOIN variants v ON v.id=c.variant_id WHERE c.id=? AND c.cart_id=?", id, cart);
      if (r && qty + r.other > r.stock) throw new Fail(`Chỉ còn ${r.stock} sản phẩm.`);
      run("UPDATE cart_items SET qty=? WHERE id=? AND cart_id=?", qty, id, cart);
    } else run("DELETE FROM cart_items WHERE id=? AND cart_id=?", id, cart);
    fresh();
  });
}
export async function applyVoucher(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const id = await cartId();
    if (fd.get("do") === "bo") run("UPDATE carts SET voucher_code=NULL WHERE id=?", id);
    else {
      const code = str(fd, "code", "mã giảm giá", 40).toUpperCase(), r = checkVoucher(code, readCart(id).subtotal);
      if (r.error) throw new Fail(r.error);
      run("UPDATE carts SET voucher_code=? WHERE id=?", code, id);
    }
    fresh();
  });
}
export async function checkout(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await currentUser(), id = await cartId();
    expireOrders();
    const b = {
      userId: u?.id ?? null, name: str(fd, "name", "họ tên", 100), phone: phone(fd), email: email(fd), address: str(fd, "address", "địa chỉ giao hàng", 300), note: str(fd, "note", "ghi chú", 500, false),
      ship: pick(fd, "ship", Object.keys(SHIPPING) as (keyof typeof SHIPPING)[], "đơn vị vận chuyển"), pay: pick(fd, "pay", payMethods().map((m) => m.id), "phương thức thanh toán"),
    };
    const seen = Number(fd.get("seen"));
    let o;
    try {
      o = placeOrder(() => {
        const c = readCart(id);
        if (c.lines.length && c.subtotal - c.discount !== seen) throw new Fail("Giá hoặc giỏ hàng vừa thay đổi. Vui lòng xem lại tổng tiền rồi đặt lại.");
        return c;
      }, b);
    } catch (e) {
      fresh(); // hiện lại giá và tồn kho mới nhất
      throw e;
    }
    after(() => mailOrder(o.id));
    fresh();
    redirect(b.pay === "vnpay" || b.pay === "momo" ? `/thanh-toan-thu/${o.token}` : `/don/${o.token}`);
  });
}
const waiting = (fd: FormData) => {
  const o = orderByToken(String(fd.get("token") ?? ""));
  if (!o) throw new Fail("Không tìm thấy đơn hàng.");
  return o;
};
export async function claimTransfer(_: Result, fd: FormData): Promise<Result> {
  return guard(() => {
    const o = waiting(fd);
    const r = run("UPDATE orders SET status='pending_transfer',transfer_at=?,expires_at=NULL WHERE id=? AND status='pending_payment' AND pay_method='transfer'", Date.now(), o.id);
    fresh();
    if (!r.changes) throw new Fail("Đơn không còn chờ thanh toán.");
  });
}
export async function switchToCod(_: Result, fd: FormData): Promise<Result> {
  return guard(() => {
    const o = waiting(fd);
    const r = run("UPDATE orders SET status='pending_confirm',pay_method='cod',expires_at=NULL WHERE id=? AND status='pending_payment'", o.id);
    fresh();
    if (!r.changes) throw new Fail("Đơn không còn chờ thanh toán.");
  });
}
/** Cổng thanh toán giả lập. Khi nối VNPay/MoMo thật: thay bằng route nhận IPN và kiểm tra chữ ký. */
export async function demoPayment(_: Result, fd: FormData): Promise<Result> {
  return guard(() => {
    if (!demoPay()) throw new Fail("Thanh toán thử đang tắt.");
    const o = waiting(fd);
    if (fd.get("result") !== "ok") redirect(`/don/${o.token}?loi=1`);
    const r = run("UPDATE orders SET status='pending_confirm',paid_at=?,expires_at=NULL WHERE id=? AND status='pending_payment' AND pay_method IN('vnpay','momo')", Date.now(), o.id);
    if (r.changes) after(() => mailOrder(o.id));
    fresh();
    redirect(`/don/${o.token}`);
  });
}
export async function toggleCompare(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const id = String(int(fd, "id", "Sản phẩm")), jar = await cookies();
    let ids = (jar.get("sc_compare")?.value ?? "").split(",").filter(Boolean);
    if (ids.includes(id)) ids = ids.filter((x) => x !== id);
    else if (ids.length >= 3) throw new Fail("So sánh tối đa 3 cây vợt. Hãy bỏ bớt một cây.");
    else if (!get("SELECT 1 FROM products WHERE id=? AND category_id='vot' AND active=1", Number(id))) throw new Fail("Chỉ so sánh được vợt.");
    else ids.push(id);
    jar.set("sc_compare", ids.join(","), { ...cookieOptions, maxAge: 7 * 86400 });
    fresh();
  });
}
export async function sendConsult(_: Result, fd: FormData): Promise<Result> {
  return guard(() => {
    run("INSERT INTO consults(topic,level,style,budget,name,phone,note,created_at) VALUES(?,?,?,?,?,?,?,?)", str(fd, "topic", "nhu cầu", 60), fd.get("level") ? pick(fd, "level", LEVELS, "trình độ") : "",
      fd.get("style") ? pick(fd, "style", STYLES, "lối chơi") : "", str(fd, "budget", "ngân sách", 60, false), str(fd, "name", "họ tên", 100), phone(fd), str(fd, "note", "ghi chú", 500, false), Date.now());
    return { ok: "Đã ghi nhận yêu cầu. Nhân viên sẽ gọi lại cho bạn." };
  });
}
export async function sendBooking(_: Result, fd: FormData): Promise<Result> {
  return guard(() => {
    const at = vnTime(`${fd.get("date")}T${pick(fd, "hour", HOURS, "giờ")}`), now = Date.now();
    if (!(at > now) || at > now + 60 * 864e5) throw new Fail("Vui lòng chọn thời gian trong 60 ngày tới.");
    const s = get<Str>("SELECT * FROM strings WHERE id=?", Number(fd.get("string")) || 0);
    if (!s) throw new Fail("Vui lòng chọn loại cước.");
    run("INSERT INTO bookings(store,at,string_name,tension,name,phone,created_at) VALUES(?,?,?,?,?,?,?)", pick(fd, "store", STORES.map((x) => x.name), "cửa hàng"), at, s.name, tension(fd), str(fd, "name", "họ tên", 100), phone(fd), now);
    return { ok: "Đã nhận yêu cầu đặt lịch. Lịch chỉ chắc chắn sau khi cửa hàng gọi xác nhận." };
  });
}
