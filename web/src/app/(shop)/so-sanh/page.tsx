import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { toggleCompare } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { Pic } from "@/components/ui";
import { all } from "@/lib/db";
import { kg, vnd } from "@/lib/format";
import { type Product, variantsOf } from "@/lib/shop";

export const metadata: Metadata = { title: "So sánh vợt" };
export default async function Compare() {
  const ids = ((await cookies()).get("sc_compare")?.value ?? "").split(",").map(Number).filter(Boolean).slice(0, 3);
  const ps = ids.length ? all<Product>(`SELECT * FROM product_view WHERE active=1 AND id IN(${ids.map(() => "?")})`, ...ids) : [];
  const set = (id: number, k: "weight" | "grip") => [...new Set(variantsOf(id).map((v) => v[k]).filter(Boolean))].join(", ") || "Chưa có";
  const rows: [string, (p: Product) => React.ReactNode][] = [["Giá", (p) => <b>{vnd(p.cur_price)}</b>], ["Thương hiệu", (p) => p.brand], ["Trọng lượng", (p) => set(p.id, "weight")], ["Chu vi cán", (p) => set(p.id, "grip")], ["Điểm cân bằng", (p) => p.balance], ["Độ cứng đũa", (p) => p.stiffness], ["Mức căng khuyến nghị", (p) => p.tension && kg(p.tension)], ["Phù hợp", (p) => p.description], ["Tình trạng", (p) => (p.stock ? "Còn hàng" : "Hết hàng")]];
  return (
    <div className="wrap page"><h1>So sánh vợt</h1>
      {ps.length ? (
        <><div className="scroll"><table className="table" style={{ minWidth: 220 + ps.length * 190 }}>
          <thead><tr><td />{ps.map((p) => <th key={p.id} scope="col" style={{ whiteSpace: "normal", color: "inherit" }}><div style={{ maxWidth: 170 }}><Pic p={p} /></div><Link href={`/san-pham/${p.slug}`}>{p.name}</Link></th>)}</tr></thead>
          <tbody>{rows.map(([t, v]) => <tr key={t}><th scope="row">{t}</th>{ps.map((p) => <td key={p.id}>{v(p)}</td>)}</tr>)}
            <tr><td />{ps.map((p) => <td key={p.id}><Link className="btn small" href={`/san-pham/${p.slug}`}>Chọn mua</Link><ActionForm action={toggleCompare} className="" hidden={{ id: p.id }} submit="Bỏ ra" submitClass="link" /></td>)}</tr></tbody>
        </table></div>{ps.length < 3 && <p><Link className="link" href="/danh-muc/vot">Thêm vợt khác để so sánh</Link></p>}</>
      ) : <div className="empty"><p>Bạn chưa chọn vợt nào. Mở trang một cây vợt rồi bấm “Thêm vào so sánh”, tối đa 3 cây.</p><Link className="btn" href="/danh-muc/vot">Chọn vợt</Link></div>}
    </div>
  );
}
