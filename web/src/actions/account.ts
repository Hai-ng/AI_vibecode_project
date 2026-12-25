"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentUser, endSession, hashToken, newToken, requireUser, safePath, startSession } from "@/lib/auth";
import { siteUrl } from "@/lib/config";
import { all, get, run, tx } from "@/lib/db";
import { email, Fail, guard, int, phone, pick, type Result, str } from "@/lib/input";
import { mailReady, sendMail } from "@/lib/mail";
import { cancelOrder, type Order, RETURN_DAYS } from "@/lib/orders";
import { hashPassword, verifyPassword } from "@/lib/password.mjs";

const fresh = () => revalidatePath("/", "layout");
const password = (fd: FormData, k: string) => {
  const v = String(fd.get(k) ?? "");
  if (v.length < 8 || v.length > 200) throw new Fail("Mật khẩu cần ít nhất 8 ký tự.");
  return v;
};

// Chống dò mật khẩu: tối đa 8 lần sai mỗi email trong 10 phút (lưu trong bộ nhớ của tiến trình)
const fails = new Map<string, { n: number; until: number }>();
const NONE = hashPassword("khong-co-tai-khoan");

export async function login(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const mail = email(fd), now = Date.now(), f = fails.get(mail);
    if (f && f.until > now && f.n >= 8) throw new Fail("Bạn đã nhập sai nhiều lần. Vui lòng thử lại sau 10 phút.");
    const u = get<{ id: number; password_hash: string; role: string }>("SELECT id,password_hash,role FROM users WHERE email=?", mail);
    const right = verifyPassword(String(fd.get("password") ?? "").slice(0, 200), u?.password_hash ?? NONE); // luôn băm để thời gian trả lời như nhau
    if (!u || !right) {
      if (fails.size > 5000) fails.clear();
      fails.set(mail, { n: f && f.until > now ? f.n + 1 : 1, until: now + 600e3 });
      throw new Fail("Email hoặc mật khẩu không đúng.");
    }
    fails.delete(mail);
    await startSession(u.id);
    fresh();
    redirect(safePath(fd.get("tiep"), u.role === "customer" ? "/tai-khoan" : "/quan-tri"));
  });
}
export async function register(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const name = str(fd, "name", "họ tên", 100), mail = email(fd), tel = phone(fd), pw = password(fd, "password");
    if (get("SELECT 1 FROM users WHERE email=?", mail)) throw new Fail("Email này đã có tài khoản. Bạn hãy đăng nhập hoặc dùng Quên mật khẩu.");
    const id = Number(run("INSERT INTO users(email,name,phone,password_hash,created_at) VALUES(?,?,?,?,?)", mail, name, tel, hashPassword(pw), Date.now()).lastInsertRowid);
    await startSession(id);
    fresh();
    redirect(safePath(fd.get("tiep"), "/tai-khoan"));
  });
}
export async function logout() {
  await endSession();
  fresh();
  redirect("/");
}
export async function forgot(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const mail = email(fd), dev = process.env.NODE_ENV !== "production";
    if (!mailReady() && !dev) throw new Fail("Trang chưa gửi được email. Vui lòng gọi hotline để được hỗ trợ.");
    const u = get<{ id: number }>("SELECT id FROM users WHERE email=?", mail);
    if (u && !get("SELECT 1 FROM reset_tokens WHERE user_id=? AND expires_at>?", u.id, Date.now() + 29 * 60e3)) {
      const t = newToken();
      run("DELETE FROM reset_tokens WHERE user_id=?", u.id);
      run("INSERT INTO reset_tokens VALUES(?,?,?)", hashToken(t), u.id, Date.now() + 30 * 60e3);
      await sendMail(mail, "Đặt lại mật khẩu", `Mở liên kết sau trong 30 phút để đặt mật khẩu mới:\n${siteUrl()}/dat-lai-mat-khau?ma=${t}\n\nNếu bạn không yêu cầu, hãy bỏ qua email này.`);
    }
    return { ok: "Nếu email này có tài khoản, liên kết đặt lại mật khẩu sẽ được gửi tới đó." + (mailReady() ? "" : " (Đang phát triển: xem liên kết trong terminal.)") };
  });
}
export async function resetPassword(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const pw = password(fd, "password"), h = hashToken(String(fd.get("ma") ?? ""));
    tx(() => {
      const t = get<{ user_id: number }>("SELECT user_id FROM reset_tokens WHERE token_hash=? AND expires_at>?", h, Date.now());
      if (!t) throw new Fail("Liên kết đã hết hạn hoặc không đúng. Vui lòng yêu cầu liên kết mới.");
      run("UPDATE users SET password_hash=? WHERE id=?", hashPassword(pw), t.user_id);
      run("DELETE FROM reset_tokens WHERE user_id=?", t.user_id);
      run("DELETE FROM sessions WHERE user_id=?", t.user_id);
    });
    redirect("/dang-nhap?doi=1");
  });
}
export async function saveProfile(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser();
    run("UPDATE users SET name=?,phone=? WHERE id=?", str(fd, "name", "họ tên", 100), phone(fd), u.id);
    fresh();
    return { ok: "Đã lưu thông tin." };
  });
}
export async function changePassword(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser(), pw = password(fd, "password");
    if (!verifyPassword(String(fd.get("old") ?? "").slice(0, 200), get<{ password_hash: string }>("SELECT password_hash FROM users WHERE id=?", u.id)!.password_hash)) throw new Fail("Mật khẩu hiện tại không đúng.");
    run("UPDATE users SET password_hash=? WHERE id=?", hashPassword(pw), u.id);
    run("DELETE FROM sessions WHERE user_id=?", u.id); // đăng xuất các thiết bị khác
    await startSession(u.id);
    return { ok: "Đã đổi mật khẩu." };
  });
}
export async function saveAddress(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser(), id = Number(fd.get("id")) || 0;
    const v = [str(fd, "label", "tên gợi nhớ", 40), str(fd, "name", "người nhận", 100), phone(fd), str(fd, "address", "địa chỉ", 300)] as const;
    if (id) run("UPDATE addresses SET label=?,name=?,phone=?,address=? WHERE id=? AND user_id=?", ...v, id, u.id);
    else {
      const n = get<{ n: number }>("SELECT COUNT(*) n FROM addresses WHERE user_id=?", u.id)!.n;
      if (n >= 20) throw new Fail("Sổ địa chỉ tối đa 20 địa chỉ.");
      run("INSERT INTO addresses(label,name,phone,address,user_id,is_default) VALUES(?,?,?,?,?,?)", ...v, u.id, n ? 0 : 1);
    }
    fresh();
    return { ok: "Đã lưu địa chỉ." };
  });
}
export async function changeAddress(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser(), id = int(fd, "id", "Địa chỉ"), remove = fd.get("do") === "xoa";
    tx(() => {
      if (!get("SELECT 1 FROM addresses WHERE id=? AND user_id=?", id, u.id)) return;
      if (remove) run("DELETE FROM addresses WHERE id=?", id);
      else run("UPDATE addresses SET is_default=(id=?) WHERE user_id=?", id, u.id);
      const left = all<{ id: number; is_default: number }>("SELECT id,is_default FROM addresses WHERE user_id=? ORDER BY is_default DESC", u.id);
      if (left.length && !left[0].is_default) run("UPDATE addresses SET is_default=1 WHERE id=?", left[0].id);
    });
    fresh();
  });
}
export async function toggleWish(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser(safePath(fd.get("back"), "/tai-khoan/yeu-thich")), id = int(fd, "id", "Sản phẩm");
    if (!get("SELECT 1 FROM products WHERE id=?", id)) throw new Fail("Không tìm thấy sản phẩm.");
    if (!run("DELETE FROM wishlist WHERE user_id=? AND product_id=?", u.id, id).changes) run("INSERT INTO wishlist VALUES(?,?)", u.id, id);
    fresh();
  });
}

const bought = (itemId: number, userId: number) =>
  get<Order & { product_id: number }>("SELECT o.*,i.product_id FROM order_items i JOIN orders o ON o.id=i.order_id WHERE i.id=? AND o.user_id=? AND o.status='completed'", itemId, userId);
export async function sendReview(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser("/tai-khoan/danh-gia"), item = int(fd, "item", "Sản phẩm"), rating = int(fd, "rating", "Số sao", 1, 5), body = str(fd, "body", "nhận xét", 1000);
    const o = bought(item, u.id);
    if (!o) throw new Fail("Chỉ đánh giá được sản phẩm trong đơn đã hoàn thành.");
    if (get("SELECT 1 FROM reviews WHERE order_item_id=?", item)) throw new Fail("Bạn đã đánh giá sản phẩm này.");
    run("INSERT INTO reviews(product_id,user_id,order_item_id,rating,body,created_at) VALUES(?,?,?,?,?,?)", o.product_id, u.id, item, rating, body, Date.now());
    fresh();
  });
}
export async function requestReturn(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await requireUser(), item = int(fd, "item", "Sản phẩm"), kind = pick(fd, "kind", ["exchange", "refund"], "hình thức"), reason = str(fd, "reason", "lý do", 500);
    const o = bought(item, u.id);
    if (!o || (o.completed_at ?? 0) + RETURN_DAYS * 864e5 < Date.now()) throw new Fail(`Chỉ yêu cầu đổi trả được trong ${RETURN_DAYS} ngày sau khi nhận hàng.`);
    if (get("SELECT 1 FROM returns WHERE order_item_id=?", item)) throw new Fail("Sản phẩm này đã có yêu cầu đổi trả.");
    run("INSERT INTO returns(order_item_id,user_id,kind,reason,created_at) VALUES(?,?,?,?,?)", item, u.id, kind, reason, Date.now());
    fresh();
  });
}
export async function cancelMine(_: Result, fd: FormData): Promise<Result> {
  return guard(async () => {
    const u = await currentUser(), o = get<Order>("SELECT * FROM orders WHERE token=?", String(fd.get("token") ?? ""));
    if (!o || (o.user_id && o.user_id !== u?.id)) throw new Fail("Không tìm thấy đơn hàng.");
    if (o.paid_at || !cancelOrder(o.id, ["pending_payment", "pending_confirm"], "Khách hủy", u?.id ?? null)) throw new Fail("Đơn này không tự hủy được nữa. Vui lòng gọi hotline.");
    fresh();
  });
}
