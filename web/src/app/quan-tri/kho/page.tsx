import type { Metadata } from "next";
import Link from "next/link";
import { adjustStock } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { Field, one, type SP } from "@/components/ui";
import { requireStaff } from "@/lib/auth";
import { all } from "@/lib/db";
import { variantLabel, when } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import type { Variant } from "@/lib/shop";
import { plain } from "@/lib/text.mjs";

export const metadata: Metadata = { title: "Kho hàng" };
export default async function Stock({ searchParams }: { searchParams: SP }) {
  await requireStaff();
  expireOrders();
  const s = await searchParams, low = one(s.sap) === "1", q = one(s.q).trim();
  const list = all<Variant & { name: string }>("SELECT v.*,p.name FROM variants v JOIN products p ON p.id=v.product_id WHERE (?=0 OR v.stock<=v.low_stock) AND (?='' OR instr(p.search,?)>0 OR instr(lower(v.sku),lower(?))>0) ORDER BY v.stock<=v.low_stock DESC,p.name,v.id", low ? 1 : 0, q, plain(q), q);
  const moves = all<{ id: number; sku: string; name: string; qty: number; reason: string; who: string | null; created_at: number }>("SELECT m.id,v.sku,p.name,m.qty,m.reason,u.name who,m.created_at FROM stock_moves m JOIN variants v ON v.id=m.variant_id JOIN products p ON p.id=v.product_id LEFT JOIN users u ON u.id=m.user_id ORDER BY m.id DESC LIMIT 30");
  return (
    <><h1>Kho hàng</h1><br />
      <div className="pills"><Link href="?" aria-current={!low ? "true" : undefined}>Tất cả</Link><Link href="?sap=1" aria-current={low ? "true" : undefined}>Sắp hết hoặc đã hết</Link></div>
      <form className="inline">{low && <input type="hidden" name="sap" value="1" />}<Field label="Tìm tên hoặc SKU" name="q" defaultValue={q} /><button className="btn small ghost">Tìm</button></form>
      <div className="scroll"><table className="table"><thead><tr><th>SKU</th><th>Sản phẩm</th><th className="num">Tồn</th><th>Nhập, xuất</th></tr></thead><tbody>{list.map((v) => <tr key={v.id}><td>{v.sku}</td><td>{v.name}<small>{variantLabel(v)}</small></td><td className="num"><b>{v.stock}</b>{v.stock <= v.low_stock && <small style={{ color: "var(--od)" }}>{v.stock ? "Sắp hết" : "Hết hàng"}</small>}</td>
        <td><ActionForm action={adjustStock} className="inline" reset hidden={{ id: v.id }} submit="Lưu" submitClass="btn small ghost"><select name="dir" aria-label="Loại phiếu"><option value="in">Nhập</option><option value="out">Xuất</option></select><input type="number" name="qty" min="1" placeholder="SL" aria-label="Số lượng" required /><input name="reason" placeholder="Lý do" aria-label="Lý do" required /></ActionForm></td></tr>)}</tbody></table></div>
      <br /><h2>Lịch sử kho</h2><div className="scroll"><table className="table"><tbody>{moves.map((m) => <tr key={m.id}><td>{when(m.created_at)}</td><td>{m.name}<small>{m.sku}</small></td><td className="num">{m.qty > 0 ? "+" : ""}{m.qty}</td><td>{m.reason}<small>{m.who ?? "Hệ thống"}</small></td></tr>)}</tbody></table></div>
    </>
  );
}
