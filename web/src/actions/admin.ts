"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { ART_KEYS } from "@/lib/art";
import { requireAdmin, requireStaff } from "@/lib/auth";
import { BALANCES, BOOKING, STIFFNESS } from "@/lib/content";
import { all, get, run, tx } from "@/lib/db";
import { vnTime } from "@/lib/format";
import { Fail, guard, int, pick, type Result, str, tension } from "@/lib/input";
import { cancelOrder, type Item, mailOrder, moveStock } from "@/lib/orders";
import { plain, slugify } from "@/lib/text.mjs";
import { saveImage } from "@/lib/upload";

const fresh = () => revalidatePath("/", "layout");
const unique = (e: unknown) => e instanceof Error && /UNIQUE/.test(e.message);
const range = (fd: FormData) => {
  const a = vnTime(String(fd.get("from"))), b = vnTime(String(fd.get("to")));
  if (!(b > a)) throw new Fail("Thời gian kết thúc phải sau thời gian bắt đầu.");
  return [a, b] as const;
};

/* UC14: đơn hàng, đan cước, đổi trả */
const NEXT = { processing: "pending_confirm", shipping: "processing", completed: "shipping" } as const;
export async function moveOrder(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireStaff(), id = int(fd, "id", "Đơn hàng");
    if (fd.get("to") === "cancelled") {
      const reason = str(fd, "reason", "lý do hủy", 300);
      if (!cancelOrder(id, ["pending_payment", "pending_confirm", "processing", "shipping"], reason, u.id)) throw new Fail("Đơn này không hủy được.");
    } else {
      const to = pick(fd, "to", ["processing", "shipping", "completed"], "trạng thái"), now = Date.now();
      if (to === "shipping" && get("SELECT 1 FROM order_items WHERE order_id=? AND string_status<>'done'", id)) throw new Fail("Còn vợt chưa đan xong, chưa thể giao.");
      const track = to === "shipping" ? str(fd, "tracking", "mã vận đơn", 60, false) : "";
      const r = run("UPDATE orders SET status=?, tracking=CASE WHEN ?<>'' THEN ? ELSE tracking END, completed_at=CASE WHEN ?='completed' THEN ? ELSE completed_at END, paid_at=CASE WHEN ?='completed' THEN COALESCE(paid_at,?) ELSE paid_at END WHERE id=? AND status=?",
        to, track, track, to, now, to, now, id, NEXT[to]);
      if (!r.changes) throw new Fail("Trạng thái đơn vừa thay đổi. Vui lòng tải lại trang.");
    }
    after(() => mailOrder(id));
    fresh();
  });
}
export async function setStringing(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireStaff();
    run("UPDATE order_items SET string_status=? WHERE id=? AND string_status IS NOT NULL AND order_id IN(SELECT id FROM orders WHERE status='processing')", pick(fd, "to", ["waiting", "doing", "done"], "trạng thái"), int(fd, "id", "Sản phẩm"));
    fresh();
  });
}
export async function decideReturn(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireStaff(), id = int(fd, "id", "Yêu cầu"), to = pick(fd, "to", ["approved", "rejected", "done"], "quyết định");
    tx(() => {
      if (!run("UPDATE returns SET status=? WHERE id=? AND status=?", to, id, to === "done" ? "approved" : "requested").changes) throw new Fail("Yêu cầu vừa được xử lý.");
      if (to === "done" && fd.get("restock")) {
        const i = get<Item & { code: string }>("SELECT i.*,o.code FROM returns r JOIN order_items i ON i.id=r.order_item_id JOIN orders o ON o.id=i.order_id WHERE r.id=?", id)!;
        moveStock(i.variant_id, i.qty, `Khách trả, đơn ${i.code}`, u.id);
      }
    });
    fresh();
  });
}
/* UC19: xác nhận chuyển khoản */
export async function decideTransfer(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireAdmin(), id = int(fd, "id", "Đơn hàng");
    const done = pick(fd, "to", ["yes", "no"], "quyết định") === "yes"
      ? run("UPDATE orders SET status='pending_confirm',paid_at=? WHERE id=? AND status='pending_transfer'", Date.now(), id).changes
      : cancelOrder(id, ["pending_transfer"], "Không nhận được tiền chuyển khoản", u.id);
    if (!done) throw new Fail("Đơn này vừa được xử lý.");
    after(() => mailOrder(id));
    fresh();
  });
}
/* UC18: lịch căng vợt; UC12: yêu cầu tư vấn */
export async function updateBooking(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const id = int(fd, "id", "Lịch hẹn");
    if (fd.get("at")) {
      const at = vnTime(String(fd.get("at")));
      if (!(at > Date.now())) throw new Fail("Thời gian mới phải ở tương lai.");
      run("UPDATE bookings SET at=? WHERE id=?", at, id);
    } else run("UPDATE bookings SET status=? WHERE id=?", pick(fd, "to", Object.keys(BOOKING), "trạng thái"), id);
    fresh();
  });
}
export async function closeConsult(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    run("UPDATE consults SET status='done' WHERE id=?", int(fd, "id", "Yêu cầu"));
    fresh();
  });
}
/* UC15: kho */
export async function adjustStock(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireStaff(), qty = int(fd, "qty", "Số lượng", 1, 10000), out = pick(fd, "dir", ["in", "out"], "loại phiếu") === "out";
    const id = int(fd, "id", "Sản phẩm"), why = str(fd, "reason", "lý do", 200);
    tx(() => moveStock(id, out ? -qty : qty, `${out ? "Xuất" : "Nhập"}: ${why}`, u.id));
    fresh();
    return { ok: out ? `Đã xuất ${qty}.` : `Đã nhập ${qty}.` };
  });
}
/* UC13: danh mục, sản phẩm, biến thể, cước */
export async function saveProduct(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    let id = Number(fd.get("id")) || 0;
    const cat = str(fd, "category", "danh mục", 60), c = get<{ name: string }>("SELECT name FROM categories WHERE id=?", cat);
    if (!c) throw new Fail("Vui lòng chọn danh mục.");
    const name = str(fd, "name", "tên sản phẩm", 150), brand = str(fd, "brand", "thương hiệu", 60), price = int(fd, "price", "Giá bán", 1000), old = fd.get("old") ? int(fd, "old", "Giá cũ") : 0;
    if (old && old <= price) throw new Fail("Giá cũ phải cao hơn giá bán.");
    const racket = cat === "vot", color = (k: string) => { const v = String(fd.get(k)); return /^#[0-9a-f]{6}$/i.test(v) ? v : "#cccccc"; };
    const vals = [name, plain(`${name} ${brand} ${c.name}`), brand, cat, price, old, str(fd, "description", "mô tả", 2000, false), fd.get("hot") ? 1 : 0, fd.get("active") ? 1 : 0, pick(fd, "art", ART_KEYS, "hình minh họa"), color("a"), color("b"),
      racket ? pick(fd, "balance", BALANCES, "điểm cân bằng") : null, racket ? pick(fd, "stiffness", STIFFNESS, "độ cứng") : null, racket ? tension(fd) : null];
    const image = await saveImage(fd.get("image"));
    if (id) run("UPDATE products SET name=?,search=?,brand=?,category_id=?,price=?,old_price=?,description=?,hot=?,active=?,art=?,color_a=?,color_b=?,balance=?,stiffness=?,tension=? WHERE id=?", ...vals, id);
    else {
      let slug = slugify(name) || "san-pham";
      if (get("SELECT 1 FROM products WHERE slug=?", slug)) slug += `-${Date.now().toString(36)}`;
      id = Number(run("INSERT INTO products(name,search,brand,category_id,price,old_price,description,hot,active,art,color_a,color_b,balance,stiffness,tension,slug,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", ...vals, slug, Date.now()).lastInsertRowid);
    }
    if (image || fd.get("noimage")) run("UPDATE products SET image=? WHERE id=?", image, id);
    fresh();
    if (!fd.get("id")) redirect(`/quan-tri/san-pham/${id}`);
    return { ok: "Đã lưu sản phẩm." };
  });
}
export async function saveVariant(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const f = (k: string) => str(fd, k, k, 40, false), low = int(fd, "low", "Mức cảnh báo", 0, 10000), sku = str(fd, "sku", "mã SKU", 40).toUpperCase(), id = Number(fd.get("id")) || 0;
    try {
      if (id) run("UPDATE variants SET sku=?,color=?,weight=?,grip=?,size=?,low_stock=? WHERE id=?", sku, f("color"), f("weight"), f("grip"), f("size"), low, id);
      else run("INSERT INTO variants(sku,color,weight,grip,size,low_stock,product_id) VALUES(?,?,?,?,?,?,?)", sku, f("color"), f("weight"), f("grip"), f("size"), low, int(fd, "product", "Sản phẩm"));
    } catch (e) {
      throw unique(e) ? new Fail("Mã SKU đã được dùng.") : e;
    }
    fresh();
    return { ok: "Đã lưu." };
  });
}
export async function saveCategory(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const name = str(fd, "name", "tên danh mục", 60), id = String(fd.get("id") || "");
    if (id) run("UPDATE categories SET name=? WHERE id=?", name, id);
    else {
      if (get("SELECT 1 FROM categories WHERE id=?", slugify(name))) throw new Fail("Danh mục đã có.");
      run("INSERT INTO categories SELECT ?,?,?,COALESCE(MAX(sort),0)+1 FROM categories", slugify(name), name, pick(fd, "art", ART_KEYS, "hình minh họa"));
    }
    fresh();
    return { ok: "Đã lưu." };
  });
}
export async function saveString(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const id = Number(fd.get("id")) || 0, price = int(fd, "price", "Giá cước");
    try {
      if (id) run("UPDATE strings SET price=? WHERE id=?", price, id);
      else run("INSERT INTO strings(name,price) VALUES(?,?)", str(fd, "name", "tên cước", 60), price);
    } catch (e) {
      throw unique(e) ? new Fail("Loại cước đã có.") : e;
    }
    fresh();
    return { ok: "Đã lưu." };
  });
}
/* UC16: khuyến mãi */
export async function saveVoucher(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const code = str(fd, "code", "mã", 40).toUpperCase(), kind = pick(fd, "kind", ["amount", "percent"], "loại giảm"), [a, b] = range(fd);
    if (!/^[A-Z0-9_-]+$/.test(code)) throw new Fail("Mã chỉ gồm chữ không dấu, số, gạch ngang.");
    try {
      run("INSERT INTO vouchers(code,kind,value,max_discount,min_order,usage_limit,starts_at,ends_at) VALUES(?,?,?,?,?,?,?,?)", code, kind, int(fd, "value", "Mức giảm", 1, kind === "percent" ? 100 : 1e8), int(fd, "max", "Giảm tối đa"), int(fd, "min", "Đơn tối thiểu"), int(fd, "limit", "Số lượt"), a, b);
    } catch (e) {
      throw unique(e) ? new Fail("Mã này đã có.") : e;
    }
    fresh();
    return { ok: `Đã tạo mã ${code}.` };
  });
}
export async function toggleVoucher(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    run("UPDATE vouchers SET active=1-active WHERE code=?", String(fd.get("code")));
    fresh();
  });
}
export async function saveFlash(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    const id = int(fd, "product", "Sản phẩm", 1), price = int(fd, "price", "Giá flash sale", 1000), [a, b] = range(fd), p = get<{ price: number }>("SELECT price FROM products WHERE id=?", id);
    if (!p || price >= p.price) throw new Fail("Giá flash sale phải thấp hơn giá bán.");
    if (all("SELECT 1 FROM flash_sales WHERE product_id=? AND starts_at<? AND ends_at>?", id, b, a).length) throw new Fail("Sản phẩm đã có flash sale trùng thời gian.");
    run("INSERT INTO flash_sales(product_id,price,starts_at,ends_at) VALUES(?,?,?,?)", id, price, a, b);
    fresh();
    return { ok: "Đã tạo flash sale." };
  });
}
export async function removeFlash(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    await requireAdmin();
    run("DELETE FROM flash_sales WHERE id=?", int(fd, "id", "Flash sale"));
    fresh();
  });
}
