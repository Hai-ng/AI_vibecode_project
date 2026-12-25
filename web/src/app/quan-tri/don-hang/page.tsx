import type { Metadata } from "next";
import Link from "next/link";
import { decideReturn, decideTransfer, moveOrder } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { OrderView } from "@/components/order-view";
import { Field, one, Pager, type SP } from "@/components/ui";
import { requireStaff } from "@/lib/auth";
import { RETURNS, STATUS } from "@/lib/content";
import { all, get } from "@/lib/db";
import { vnd, when } from "@/lib/format";
import { expireOrders, itemsOf, type Order } from "@/lib/orders";

export const metadata: Metadata = { title: "Đơn hàng" };
const PER = 20;
const Actions = ({ o, admin }: { o: Order; admin: boolean }) => {
  const id = { id: o.id }, stringing = itemsOf(o.id).some((i) => i.string_status && i.string_status !== "done");
  return (
    <div className="stack">
      <div className="acts">
        {o.status === "pending_transfer" && (admin ? <>
          <ActionForm action={decideTransfer} className="" hidden={{ ...id, to: "yes" }} submit={`Đã nhận đủ ${vnd(o.total)}`} submitClass="btn small" confirm={`Xác nhận đã nhận ${vnd(o.total)} với nội dung ${o.code}?`} />
          <ActionForm action={decideTransfer} className="" hidden={{ ...id, to: "no" }} submit="Không nhận được tiền, hủy đơn" submitClass="link" confirm="Hủy đơn và hoàn kho?" /></> : <p className="mut">Chờ quản trị viên xác nhận chuyển khoản.</p>)}
        {o.status === "pending_confirm" && <ActionForm action={moveOrder} className="" hidden={{ ...id, to: "processing" }} submit="Xác nhận đơn" submitClass="btn small" />}
        {o.status === "processing" && (stringing ? <p>Còn vợt chưa đan xong. <Link className="link" href="/quan-tri/dan-cuoc">Mở màn hình đan cước</Link></p> : <ActionForm action={moveOrder} className="inline" hidden={{ ...id, to: "shipping" }} submit="Giao cho vận chuyển" submitClass="btn small"><label>Mã vận đơn<input name="tracking" /></label></ActionForm>)}
        {o.status === "shipping" && <ActionForm action={moveOrder} className="" hidden={{ ...id, to: "completed" }} submit={o.paid_at ? "Đã giao xong" : `Đã giao, đã thu ${vnd(o.total)}`} submitClass="btn small" confirm="Hoàn thành đơn này?" />}
      </div>
      {["pending_payment", "pending_confirm", "processing", "shipping"].includes(o.status) && <details><summary>Hủy đơn</summary><ActionForm action={moveOrder} className="inline" hidden={{ ...id, to: "cancelled" }} submit="Hủy đơn, hoàn kho" submitClass="btn small ghost" confirm={o.paid_at ? "Đơn ĐÃ THANH TOÁN. Bạn phải tự hoàn tiền cho khách. Vẫn hủy?" : "Hủy đơn này?"}><label>Lý do<input name="reason" required /></label></ActionForm></details>}
      {o.status === "cancelled" && <p>Lý do hủy: {o.cancel_reason}{o.paid_at && <b> Đơn đã thanh toán, cần hoàn tiền cho khách.</b>}</p>}
    </div>
  );
};
export default async function Orders({ searchParams }: { searchParams: SP }) {
  const u = await requireStaff(), s = await searchParams, st = one(s.tt), q = one(s.q).trim(), returns = st === "doi-tra";
  expireOrders();
  const where = "(?='' OR status=?) AND (?='' OR code LIKE '%'||?||'%' OR phone LIKE '%'||?||'%')", v = [st, st, q, q, q];
  const total = returns ? 0 : get<{ n: number }>(`SELECT COUNT(*) n FROM orders WHERE ${where}`, ...v)!.n, pages = Math.max(1, Math.ceil(total / PER)), page = Math.min(pages, Math.max(1, Math.floor(Number(one(s.trang))) || 1));
  const list = returns ? [] : all<Order>(`SELECT * FROM orders WHERE ${where} ORDER BY id DESC LIMIT ${PER} OFFSET ${(page - 1) * PER}`, ...v);
  const n = new Map(all<{ status: string; n: number }>("SELECT status,COUNT(*) n FROM orders GROUP BY status").map((r) => [r.status, r.n]));
  const rs = returns ? all<{ id: number; kind: string; reason: string; status: keyof typeof RETURNS; created_at: number; code: string; name: string; phone: string; item: string; variant: string; qty: number }>("SELECT r.id,r.kind,r.reason,r.status,r.created_at,o.code,o.name,o.phone,i.name item,i.variant,i.qty FROM returns r JOIN order_items i ON i.id=r.order_item_id JOIN orders o ON o.id=i.order_id ORDER BY r.status IN('rejected','done'),r.id DESC LIMIT 100") : [];
  return (
    <><h1>Đơn hàng</h1><br />
      <div className="pills">{[["", "Tất cả"], ...Object.entries(STATUS), ["doi-tra", "Đổi trả"]].map(([k, t]) => <Link key={k} href={k ? `?tt=${k}` : "?"} aria-current={k === st ? "true" : undefined}>{t}{n.has(k) && ` (${n.get(k)})`}</Link>)}</div>
      {returns ? (rs.length ? rs.map((r) => <section className="panel" key={r.id} style={{ marginBottom: 12 }}><p><b>{r.item}</b> ({r.variant}) x {r.qty} <span className={`state ${r.status}`}>{RETURNS[r.status]}</span></p><p>Đơn {r.code}, {r.name}, {r.phone}, {when(r.created_at)}<br />{r.kind === "refund" ? "Trả hàng, hoàn tiền" : "Đổi sản phẩm"}: {r.reason}</p>
        <div className="acts">{r.status === "requested" && <><ActionForm action={decideReturn} className="" hidden={{ id: r.id, to: "approved" }} submit="Duyệt" submitClass="btn small" /><ActionForm action={decideReturn} className="" hidden={{ id: r.id, to: "rejected" }} submit="Từ chối" submitClass="btn small ghost" confirm="Từ chối yêu cầu?" /></>}{r.status === "approved" && <ActionForm action={decideReturn} className="inline" hidden={{ id: r.id, to: "done" }} submit="Đã nhận hàng trả" submitClass="btn small"><label className="check"><input type="checkbox" name="restock" defaultChecked /> Nhập lại vào kho</label></ActionForm>}</div></section>) : <p>Chưa có yêu cầu đổi trả.</p>)
        : <><form className="inline" style={{ marginBottom: 16 }}>{st && <input type="hidden" name="tt" value={st} />}<Field label="Tìm theo mã đơn, số điện thoại" name="q" defaultValue={q} /><button className="btn small ghost">Tìm</button></form>
          {!list.length && <p>Không có đơn hàng nào.</p>}
          {list.map((o) => <details key={`${o.id}${o.status}`} open={list.length === 1}><summary>{o.code}, {o.name}, {vnd(o.total)}, {when(o.created_at)}<span className={`state ${o.status}`}>{STATUS[o.status]}</span></summary><OrderView o={o} /><p className="mut">{o.email}{o.transfer_at && `. Khách báo đã chuyển khoản lúc ${when(o.transfer_at)}`}</p><Actions o={o} admin={u.role === "admin"} /></details>)}
          <Pager page={page} pages={pages} href={(x) => `?${new URLSearchParams({ tt: st, q, trang: String(x) })}`} /></>}
    </>
  );
}
