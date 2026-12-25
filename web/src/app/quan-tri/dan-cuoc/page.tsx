import type { Metadata } from "next";
import { setStringing } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { services } from "@/components/order-view";
import { requireStaff } from "@/lib/auth";
import { STRINGING } from "@/lib/content";
import { all } from "@/lib/db";
import { when } from "@/lib/format";
import type { Item } from "@/lib/orders";

export const metadata: Metadata = { title: "Đan cước" };
export default async function Stringing() {
  await requireStaff();
  const list = all<Item & { code: string; customer: string; created_at: number }>("SELECT i.*,o.code,o.name customer,o.created_at FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.status='processing' AND i.string_status IS NOT NULL ORDER BY o.id,i.id");
  return (
    <><h1>Tiến độ đan cước</h1><p className="mut">Vợt trong các đơn đang xử lý, đơn cũ xếp trước. Đan xong hết thì đơn mới giao được.</p>
      {list.length ? <div className="scroll"><table className="table"><thead><tr><th>Đơn</th><th>Vợt</th><th>Yêu cầu</th><th>Trạng thái</th><th>Chuyển sang</th></tr></thead><tbody>{list.map((i) => <tr key={i.id}><td><b>{i.code}</b><small>{i.customer}<br />{when(i.created_at)}</small></td><td>{i.name} x {i.qty}<small>{i.variant}</small></td><td>{services(i)}</td><td><span className={`state ${i.string_status}`}>{STRINGING[i.string_status!]}</span></td>
        <td><ActionForm action={setStringing} className="acts" hidden={{ id: i.id }}>{Object.entries(STRINGING).filter(([k]) => k !== i.string_status).map(([k, t]) => <button key={k} className="btn small ghost" name="to" value={k}>{t}</button>)}</ActionForm></td></tr>)}</tbody></table></div> : <p>Không có vợt nào cần đan.</p>}
    </>
  );
}
