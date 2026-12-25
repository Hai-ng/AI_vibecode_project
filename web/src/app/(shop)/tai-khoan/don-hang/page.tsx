import type { Metadata } from "next";
import Link from "next/link";
import { requestReturn } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { OrderView } from "@/components/order-view";
import { Field, Select } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { RETURNS, STATUS } from "@/lib/content";
import { all } from "@/lib/db";
import { day, now, vnd } from "@/lib/format";
import { expireOrders, type Item, type Order, RETURN_DAYS } from "@/lib/orders";

export const metadata: Metadata = { title: "Đơn hàng của tôi" };
export default async function MyOrders() {
  const u = await requireUser("/tai-khoan/don-hang");
  expireOrders();
  const list = all<Order>("SELECT * FROM orders WHERE user_id=? ORDER BY id DESC LIMIT 100", u.id), t = now();
  const back = new Map(all<{ order_item_id: number; status: keyof typeof RETURNS }>("SELECT order_item_id,status FROM returns WHERE user_id=?", u.id).map((r) => [r.order_item_id, r.status]));
  const returnBox = (o: Order, i: Item) => {
    const s = back.get(i.id);
    if (s) return <span className={`state ${s}`}>Đổi trả: {RETURNS[s]}</span>;
    if (o.status !== "completed" || o.completed_at! + RETURN_DAYS * 864e5 < t) return null;
    return <details><summary>Yêu cầu đổi trả</summary><ActionForm action={requestReturn} hidden={{ item: i.id }} submit="Gửi yêu cầu"><Select label="Hình thức" name="kind" options={[["exchange", "Đổi sản phẩm"], ["refund", "Trả hàng, hoàn tiền"]]} /><Field label="Lý do" name="reason" required /></ActionForm></details>;
  };
  return (
    <div className="admin"><h1>Đơn hàng</h1><br />
      {!list.length && <div className="empty"><p>Bạn chưa có đơn hàng nào.</p><Link className="btn" href="/san-pham">Mua sắm</Link></div>}
      {list.map((o, n) => <details key={o.id} open={!n}><summary>{o.code}, {day(o.created_at)}, {vnd(o.total)}<span className={`state ${o.status}`}>{STATUS[o.status]}</span></summary><OrderView o={o} extra={(i) => returnBox(o, i)} /><Link className="link" href={`/don/${o.token}`}>{o.status === "pending_payment" ? "Thanh toán" : "Xem trang đơn hàng"}</Link></details>)}
    </div>
  );
}
