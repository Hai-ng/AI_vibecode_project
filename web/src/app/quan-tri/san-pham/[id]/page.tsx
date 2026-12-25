import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { saveProduct, saveVariant } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { Field, Pic, Select, TENSIONS } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { ART_NAMES, BALANCES, STIFFNESS } from "@/lib/content";
import { get } from "@/lib/db";
import { categories, type Product, type Variant, variantsOf } from "@/lib/shop";

export const metadata: Metadata = { title: "Sửa sản phẩm" };
const VariantFields = ({ v }: { v?: Variant }) => <>{([["sku", "SKU"], ["color", "Màu"], ["weight", "Trọng lượng (U)"], ["grip", "Cán (G)"], ["size", "Size"]] as const).map(([k, t]) => <label key={k}>{t}<input name={k} defaultValue={v?.[k]} required={k === "sku"} style={{ width: 118 }} /></label>)}<label>Báo khi còn<input name="low" type="number" min="0" defaultValue={v?.low_stock ?? 3} required /></label></>;
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params, p = id === "moi" ? undefined : get<Product>("SELECT * FROM product_view WHERE id=?", Number(id) || 0);
  if (!p && id !== "moi") notFound();
  return (
    <div className="stack"><p className="crumb"><Link href="/quan-tri/san-pham">Sản phẩm</Link></p><h1>{p?.name ?? "Thêm sản phẩm"}</h1>
      <section className="panel"><ActionForm action={saveProduct} hidden={p ? { id: p.id } : {}} submit="Lưu sản phẩm">
        <Field full label="Tên" name="name" defaultValue={p?.name} required /><Field label="Thương hiệu" name="brand" defaultValue={p?.brand} required /><Select label="Danh mục" name="category" defaultValue={p?.category_id} options={categories().map((c) => [c.id, c.name] as const)} />
        <Field label="Giá bán (đồng)" name="price" type="number" min="1000" defaultValue={p?.price} required /><Field label="Giá cũ (để trống nếu không giảm)" name="old" type="number" min="0" defaultValue={p?.old_price || ""} />
        <label className="full">Mô tả<textarea name="description" rows={3} defaultValue={p?.description} /></label>
        <Select label="Điểm cân bằng (vợt)" name="balance" options={BALANCES} defaultValue={p?.balance ?? "Cân bằng"} /><Select label="Độ cứng đũa (vợt)" name="stiffness" options={STIFFNESS} defaultValue={p?.stiffness ?? "Trung bình"} /><Select full label="Mức căng khuyến nghị (vợt)" name="tension" options={TENSIONS} defaultValue={String(p?.tension ?? 10.5)} />
        <label>Ảnh sản phẩm (JPG, PNG, WebP, tối đa 5 MB)<input type="file" name="image" accept="image/jpeg,image/png,image/webp" /></label><div style={{ width: 130 }}>{p && <Pic p={p} />}{p?.image && <label className="check"><input type="checkbox" name="noimage" /> Gỡ ảnh</label>}</div>
        <Select label="Hình vẽ khi chưa có ảnh" name="art" options={ART_NAMES} defaultValue={p?.art} /><div className="acts"><Field label="Màu 1" name="a" type="color" defaultValue={p?.color_a ?? "#f0600a"} /><Field label="Màu 2" name="b" type="color" defaultValue={p?.color_b ?? "#ffffff"} /></div>
        <label className="check"><input type="checkbox" name="active" defaultChecked={!p || !!p.active} /> Đang bán</label><label className="check"><input type="checkbox" name="hot" defaultChecked={!!p?.hot} /> Gắn nhãn bán chạy</label>
      </ActionForm></section>
      {p ? <section className="panel"><h2>Phiên bản</h2><p className="mut">Nhập, xuất số lượng ở mục <Link className="link" href={`/quan-tri/kho?q=${encodeURIComponent(p.name)}`}>Kho hàng</Link>.</p>
        {variantsOf(p.id).map((v) => <ActionForm key={v.id} action={saveVariant} className="inline" hidden={{ id: v.id }} submit={`Lưu (tồn ${v.stock})`} submitClass="link"><VariantFields v={v} /></ActionForm>)}
        <details style={{ marginTop: 14 }} open={!variantsOf(p.id).length}><summary>Thêm phiên bản</summary><ActionForm action={saveVariant} className="inline" reset hidden={{ product: p.id }} submit="Thêm" submitClass="btn small"><VariantFields /></ActionForm></details></section> : <p className="mut">Lưu sản phẩm trước, sau đó thêm phiên bản và nhập kho.</p>}
    </div>
  );
}
