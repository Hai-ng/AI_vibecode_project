import type { Metadata } from "next";
import { closeConsult, updateBooking } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { requireAdmin } from "@/lib/auth";
import { BOOKING } from "@/lib/content";
import { all } from "@/lib/db";
import { kg, when } from "@/lib/format";

export const metadata: Metadata = { title: "Lịch căng vợt" };
type B = { id: number; store: string; at: number; string_name: string; tension: number; name: string; phone: string; status: keyof typeof BOOKING };
const NEXT: Record<B["status"], [B["status"], string][]> = { new: [["accepted", "Nhận lịch"], ["rejected", "Từ chối"]], accepted: [["waiting", "Đã nhận vợt"], ["rejected", "Hủy lịch"]], waiting: [["doing", "Bắt đầu đan"]], doing: [["done", "Đan xong"]], done: [], rejected: [] };
export default async function Bookings() {
  await requireAdmin();
  const list = all<B>("SELECT * FROM bookings ORDER BY status IN('done','rejected'),at LIMIT 200");
  const asks = all<{ id: number; topic: string; level: string; style: string; budget: string; name: string; phone: string; note: string; status: string; created_at: number }>("SELECT * FROM consults ORDER BY status='done',id DESC LIMIT 100");
  return (
    <><h1>Lịch căng vợt</h1><p className="mut">Nhận lịch xong hãy gọi báo khách, trang chưa tự nhắn tin.</p>
      {list.length ? <div className="scroll"><table className="table"><thead><tr><th>Thời gian</th><th>Khách</th><th>Yêu cầu</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>{list.map((b) => <tr key={b.id}><td><b>{when(b.at)}</b><small>{b.store}</small></td><td>{b.name}<small><a href={`tel:${b.phone}`}>{b.phone}</a></small></td><td>{b.string_name}, {kg(b.tension)}</td><td><span className={`state ${b.status}`}>{BOOKING[b.status]}</span></td>
        <td><div className="acts">{NEXT[b.status].map(([k, t]) => <ActionForm key={k} action={updateBooking} className="" hidden={{ id: b.id, to: k }} submit={t} submitClass={`btn small ${k === "rejected" ? "ghost" : ""}`} confirm={k === "rejected" ? `${t} của ${b.name}?` : undefined} />)}</div>
          {["new", "accepted"].includes(b.status) && <ActionForm action={updateBooking} className="inline" reset hidden={{ id: b.id }} submit="Đổi giờ" submitClass="link"><input type="datetime-local" name="at" aria-label="Giờ mới" required /></ActionForm>}</td></tr>)}</tbody></table></div> : <p>Chưa có lịch hẹn.</p>}
      <br /><h2>Yêu cầu tư vấn</h2>
      {asks.length ? <div className="scroll"><table className="table"><tbody>{asks.map((c) => <tr key={c.id}><td>{when(c.created_at)}</td><td>{c.name}<small><a href={`tel:${c.phone}`}>{c.phone}</a></small></td><td>{c.topic}<small>{[c.level, c.style, c.budget, c.note].filter(Boolean).join(", ")}</small></td><td>{c.status === "new" ? <ActionForm action={closeConsult} className="" hidden={{ id: c.id }} submit="Đã gọi" submitClass="btn small" /> : <span className="state done">Đã gọi</span>}</td></tr>)}</tbody></table></div> : <p>Chưa có yêu cầu.</p>}
    </>
  );
}
