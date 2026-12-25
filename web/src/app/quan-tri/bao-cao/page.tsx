import type { Metadata } from "next";
import Link from "next/link";
import { one, type SP } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { all, get } from "@/lib/db";
import { day, isoDay, now, vnd } from "@/lib/format";
import { expireOrders } from "@/lib/orders";

export const metadata: Metadata = { title: "Báo cáo" };
// Doanh thu: đơn đã thu tiền và chưa hủy, tính theo ngày thu tiền (giờ Việt Nam). Tiền hoàn trừ riêng.
const PAID = "paid_at IS NOT NULL AND status<>'cancelled' AND paid_at>=?";
export default async function Report({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  expireOrders();
  const ngay = one((await searchParams).ngay);
  const days = [7, 30, 90].find((d) => String(d) === ngay) ?? 30, t = now();
  const from = Date.parse(isoDay(t - (days - 1) * 864e5) + "T00:00+07:00");
  const k = get<{ n: number; total: number }>(`SELECT COUNT(*) n,COALESCE(SUM(total),0) total FROM orders WHERE ${PAID}`, from)!;
  const refund = get<{ v: number }>("SELECT COALESCE(SUM((i.unit_price+i.string_price)*i.qty*(o.subtotal-o.discount)/MAX(o.subtotal,1)),0) v FROM returns r JOIN order_items i ON i.id=r.order_item_id JOIN orders o ON o.id=i.order_id WHERE r.kind='refund' AND r.status='done' AND o.paid_at>=?", from)!.v;
  const cancelled = get<{ n: number }>("SELECT COUNT(*) n FROM orders WHERE status='cancelled' AND created_at>=?", from)!.n;
  const byDay = new Map(all<{ d: string; v: number }>(`SELECT date(paid_at/1000,'unixepoch','+7 hours') d,SUM(total) v FROM orders WHERE ${PAID} GROUP BY d`, from).map((r) => [r.d, r.v]));
  const bars = Array.from({ length: days }, (_, i) => { const at = from + i * 864e5; return { at, v: byDay.get(isoDay(at)) ?? 0 }; }), max = Math.max(...bars.map((b) => b.v));
  const best = all<{ id: number; name: string; n: number; v: number }>(`SELECT i.product_id id,i.name,SUM(i.qty) n,SUM((i.unit_price+i.string_price)*i.qty) v FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.${PAID.replace(/AND (status|paid_at)/g, "AND o.$1")} GROUP BY i.product_id ORDER BY n DESC,v DESC LIMIT 10`, from);
  return (
    <><h1>Báo cáo doanh thu</h1><br />
      <div className="pills">{[7, 30, 90].map((d) => <Link key={d} href={`?ngay=${d}`} aria-current={d === days ? "true" : undefined}>{d} ngày</Link>)}</div>
      <div className="kpis"><div className="panel">Doanh thu<b>{vnd(k.total)}</b></div><div className="panel">Đã hoàn tiền<b>{vnd(refund)}</b></div><div className="panel">Đơn đã thu tiền<b>{k.n}</b></div><div className="panel">Đơn hủy<b>{cancelled}</b></div></div>
      <section className="panel"><h2>Doanh thu theo ngày</h2>
        {max ? <><small>Cao nhất: {vnd(max)}</small><div className="bars" role="img" aria-label={`Doanh thu ${days} ngày, tổng ${vnd(k.total)}`}>{bars.map((b) => <div key={b.at} title={`${day(b.at)}: ${vnd(b.v)}`} style={{ height: `${(b.v / max) * 100}%` }} />)}</div><div className="axis"><span>{day(bars[0].at)}</span><span>{day(t)}</span></div>
          <details style={{ marginTop: 16 }}><summary>Xem dạng bảng</summary><table className="table"><tbody>{bars.filter((b) => b.v).map((b) => <tr key={b.at}><td>{day(b.at)}</td><td className="num">{vnd(b.v)}</td></tr>)}</tbody></table></details></> : <p>Chưa có doanh thu trong {days} ngày qua.</p>}
      </section><br />
      <section className="panel"><h2>Bán chạy</h2>{best.length ? <div className="scroll"><table className="table"><thead><tr><th>Sản phẩm</th><th className="num">Số lượng</th><th className="num">Tiền hàng</th></tr></thead><tbody>{best.map((b) => <tr key={b.id}><td>{b.name}</td><td className="num">{b.n}</td><td className="num">{vnd(b.v)}</td></tr>)}</tbody></table></div> : <p>Chưa có dữ liệu.</p>}</section>
    </>
  );
}
