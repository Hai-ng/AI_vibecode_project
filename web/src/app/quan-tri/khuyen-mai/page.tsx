import type { Metadata } from "next";
import { removeFlash, saveFlash, saveVoucher, toggleVoucher } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { Field, Select } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/db";
import { now, vnd, when } from "@/lib/format";
import type { VoucherRow } from "@/lib/shop";

export const metadata: Metadata = { title: "Khuyến mãi" };
const Range = () => <><Field label="Bắt đầu" name="from" type="datetime-local" required /><Field label="Kết thúc" name="to" type="datetime-local" required /></>;
export default async function Promo() {
  await requireAdmin();
  const t = now(), vs = all<VoucherRow>("SELECT * FROM vouchers ORDER BY active DESC,ends_at DESC"), fs = all<{ id: number; name: string; price: number; base: number; starts_at: number; ends_at: number }>("SELECT f.*,p.name,p.price base FROM flash_sales f JOIN products p ON p.id=f.product_id ORDER BY f.ends_at DESC LIMIT 50");
  const ps = all<{ id: number; name: string; price: number }>("SELECT id,name,price FROM products WHERE active=1 ORDER BY name"), state = (a: number, b: number) => (t < a ? "Sắp diễn ra" : t < b ? "Đang chạy" : "Đã kết thúc");
  return (
    <div className="stack"><h1>Khuyến mãi</h1>
      <section className="panel"><h2>Mã giảm giá</h2><div className="scroll"><table className="table"><thead><tr><th>Mã</th><th>Mức giảm</th><th>Đã dùng</th><th>Thời gian</th><th /></tr></thead><tbody>{vs.map((v) => <tr key={v.code}><td><b>{v.code}</b><small>{v.active ? state(v.starts_at, v.ends_at) : "Đã tắt"}</small></td><td>{v.kind === "percent" ? `${v.value}%` : vnd(v.value)}<small>{v.max_discount > 0 && `Tối đa ${vnd(v.max_discount)}. `}{v.min_order > 0 && `Đơn từ ${vnd(v.min_order)}`}</small></td><td>{v.used}/{v.usage_limit || "không giới hạn"}</td><td>{when(v.starts_at)}<br />{when(v.ends_at)}</td><td><ActionForm action={toggleVoucher} className="" hidden={{ code: v.code }} submit={v.active ? "Tắt" : "Bật"} submitClass="btn small ghost" /></td></tr>)}</tbody></table></div>
        <details style={{ marginTop: 14 }}><summary>Tạo mã mới</summary><ActionForm action={saveVoucher} reset submit="Tạo mã"><Field label="Mã" name="code" required /><Select label="Loại" name="kind" options={[["amount", "Số tiền (đồng)"], ["percent", "Phần trăm"]]} /><Field label="Mức giảm" name="value" type="number" min="1" required /><Field label="Giảm tối đa (0: không giới hạn)" name="max" type="number" min="0" defaultValue="0" required /><Field label="Đơn tối thiểu" name="min" type="number" min="0" defaultValue="0" required /><Field label="Số lượt (0: không giới hạn)" name="limit" type="number" min="0" defaultValue="0" required /><Range /></ActionForm></details></section>
      <section className="panel"><h2>Flash sale</h2>{fs.length ? <div className="scroll"><table className="table"><tbody>{fs.map((f) => <tr key={f.id}><td>{f.name}<small>{state(f.starts_at, f.ends_at)}</small></td><td><b>{vnd(f.price)}</b><small>Giá thường {vnd(f.base)}</small></td><td>{when(f.starts_at)}<br />{when(f.ends_at)}</td><td><ActionForm action={removeFlash} className="" hidden={{ id: f.id }} submit="Xóa" submitClass="link" confirm="Xóa flash sale này?" /></td></tr>)}</tbody></table></div> : <p>Chưa có flash sale.</p>}
        <details style={{ marginTop: 14 }}><summary>Tạo flash sale</summary><ActionForm action={saveFlash} reset submit="Tạo flash sale"><Select full label="Sản phẩm" name="product" options={ps.map((p) => [String(p.id), `${p.name} (${vnd(p.price)})`] as const)} /><Field full label="Giá flash sale" name="price" type="number" min="1000" required /><Range /></ActionForm></details></section>
    </div>
  );
}
