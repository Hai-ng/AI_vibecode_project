import "server-only";
import { randomInt } from "node:crypto";
import { newToken } from "./auth";
import { siteUrl } from "./config";
import { SHIPPING, STATUS } from "./content";
import { all, get, run, tx } from "./db";
import { vnd } from "./format";
import { Fail } from "./input";
import { sendMail } from "./mail";
import { type readCart, shortages } from "./shop";

export const HOLD = 30 * 60e3; // giữ hàng 30 phút cho đơn trả trước
export const RETURN_DAYS = 7; // số ngày được yêu cầu đổi trả sau khi nhận hàng

export type Order = {
  id: number; code: string; token: string; user_id: number | null; name: string; phone: string; email: string; address: string; note: string; ship_method: string; ship_fee: number; tracking: string;
  subtotal: number; discount: number; voucher_code: string | null; total: number; pay_method: string; status: keyof typeof STATUS; expires_at: number | null; transfer_at: number | null; paid_at: number | null;
  completed_at: number | null; cancel_reason: string; created_at: number;
};
export type Item = { id: number; order_id: number; product_id: number; variant_id: number; name: string; variant: string; qty: number; unit_price: number; string_name: string | null; string_price: number; tension: number | null; wrap: number; logo: number; string_status: "waiting" | "doing" | "done" | null };

export const itemsOf = (orderId: number) => all<Item>("SELECT * FROM order_items WHERE order_id=? ORDER BY id", orderId);
export const moveStock = (variantId: number, qty: number, reason: string, userId: number | null = null) => {
  const r = run("UPDATE variants SET stock=stock+? WHERE id=? AND stock+?>=0", qty, variantId, qty);
  if (!r.changes) throw new Fail("Không đủ hàng trong kho.");
  run("INSERT INTO stock_moves(variant_id,qty,reason,user_id,created_at) VALUES(?,?,?,?,?)", variantId, qty, reason, userId, Date.now());
};

type Buyer = { userId: number | null; name: string; phone: string; email: string; address: string; note: string; ship: keyof typeof SHIPPING; pay: string };
/** Tạo đơn, trừ kho, tính lượt voucher, xóa giỏ: tất cả trong một giao dịch */
export const placeOrder = (load: () => ReturnType<typeof readCart>, b: Buyer) =>
  tx(() => {
    const cart = load(), now = Date.now();
    if (!cart.lines.length) throw new Fail("Giỏ hàng đang trống.");
    const miss = shortages(cart.lines);
    if (miss.length) throw new Fail(miss.map((m) => `${m.name}: bạn chọn ${m.need}, còn ${m.have}.`).join(" ") + " Vui lòng điều chỉnh giỏ hàng.");
    if (cart.voucherError) throw new Fail(`${cart.voucherError} Vui lòng bỏ mã trong giỏ hàng.`);
    const fee = SHIPPING[b.ship].fee, total = cart.subtotal - cart.discount + fee, token = newToken(), prepaid = b.pay !== "cod";
    let code; do code = `SC${randomInt(100000, 1000000)}`; while (get("SELECT 1 FROM orders WHERE code=?", code));
    const id = Number(run(
      "INSERT INTO orders(code,token,user_id,name,phone,email,address,note,ship_method,ship_fee,subtotal,discount,voucher_code,total,pay_method,status,expires_at,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      code, token, b.userId, b.name, b.phone, b.email, b.address, b.note, b.ship, fee, cart.subtotal, cart.discount, cart.voucher, total, b.pay, prepaid ? "pending_payment" : "pending_confirm", prepaid ? now + HOLD : null, now).lastInsertRowid);
    for (const l of cart.lines) {
      run("INSERT INTO order_items(order_id,product_id,variant_id,name,variant,qty,unit_price,string_name,string_price,tension,wrap,logo,string_status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
        id, l.product_id, l.variant_id, l.name, l.label, l.qty, l.unit, l.string_name, l.string_price, l.tension, l.wrap, l.logo, l.string_name ? "waiting" : null);
      moveStock(l.variant_id, -l.qty, `Đơn ${code}`);
    }
    if (cart.voucher) run("UPDATE vouchers SET used=used+1 WHERE code=?", cart.voucher);
    run("DELETE FROM carts WHERE id=?", cart.id!);
    return { id, token };
  });

/** Hủy đơn, hoàn kho và lượt voucher. Trả về false nếu đơn không còn ở trạng thái from. */
const cancel = (id: number, from: string[], reason: string, userId: number | null) => {
  const o = get<Order>("SELECT * FROM orders WHERE id=?", id);
  if (!o || !from.includes(o.status)) return false;
  run("UPDATE orders SET status='cancelled',cancel_reason=? WHERE id=?", reason, id);
  for (const i of itemsOf(id)) moveStock(i.variant_id, i.qty, `Hủy đơn ${o.code}`, userId);
  if (o.voucher_code) run("UPDATE vouchers SET used=MAX(used-1,0) WHERE code=?", o.voucher_code);
  return true;
};
export const cancelOrder = (id: number, from: string[], reason: string, userId: number | null) => tx(() => cancel(id, from, reason, userId));

/** Hủy các đơn quá 30 phút chưa trả tiền. Gọi trước khi đọc tồn kho hoặc đơn hàng. */
export const expireOrders = () => {
  if (!get("SELECT 1 FROM orders WHERE status='pending_payment' AND expires_at<=?", Date.now())) return;
  tx(() => {
    for (const o of all<Order>("SELECT * FROM orders WHERE status='pending_payment' AND expires_at<=?", Date.now())) cancel(o.id, ["pending_payment"], "Quá 30 phút chưa thanh toán", null);
  });
};
export const orderByToken = (token: string) => { expireOrders(); return get<Order>("SELECT * FROM orders WHERE token=?", token); };

export const mailOrder = async (id: number) => {
  const o = get<Order>("SELECT * FROM orders WHERE id=?", id)!;
  await sendMail(o.email, `Đơn hàng ${o.code}: ${STATUS[o.status]}`,
    `Chào ${o.name},\n\n${itemsOf(id).map((i) => `- ${i.name} (${i.variant})${i.string_name ? `, cước ${i.string_name} ${i.tension} kg` : ""} x ${i.qty}`).join("\n")}\n\nTổng cộng: ${vnd(o.total)}\nTrạng thái: ${STATUS[o.status]}\nXem đơn: ${siteUrl()}/don/${o.token}`);
};
