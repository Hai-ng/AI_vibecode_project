import type { Metadata } from "next";
import Link from "next/link";
import { saveCategory, saveString } from "@/actions/admin";
import { ActionForm } from "@/components/action-form";
import { Field, one, Pic, Select, type SP } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { ART_NAMES } from "@/lib/content";
import { all } from "@/lib/db";
import { vnd } from "@/lib/format";
import { categories, type Product, strings } from "@/lib/shop";
import { plain } from "@/lib/text.mjs";

export const metadata: Metadata = { title: "Sản phẩm" };
export default async function Products({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const q = one((await searchParams).q).trim(), list = all<Product & { cat: string }>("SELECT p.*,c.name cat FROM product_view p JOIN categories c ON c.id=p.category_id WHERE instr(p.search,?)>0 ORDER BY p.id DESC", plain(q));
  return (
    <div className="stack"><div className="head" style={{ margin: 0 }}><h1>Sản phẩm</h1><Link className="btn" href="/quan-tri/san-pham/moi">Thêm sản phẩm</Link></div>
      <form className="inline"><Field label="Tìm sản phẩm" name="q" defaultValue={q} /><button className="btn small ghost">Tìm</button></form>
      <div className="scroll"><table className="table"><thead><tr><th /><th>Tên</th><th>Danh mục</th><th className="num">Giá</th><th className="num">Tồn</th><th /></tr></thead><tbody>{list.map((p) => <tr key={p.id}><td><div style={{ width: 52 }}><Pic p={p} /></div></td><td>{p.name}<small>{p.brand}{!p.active && ", đang ẩn"}</small></td><td>{p.cat}</td><td className="num">{vnd(p.price)}</td><td className="num">{p.stock}</td><td><Link className="link" href={`/quan-tri/san-pham/${p.id}`}>Sửa</Link></td></tr>)}</tbody></table></div>
      <section className="panel"><h2>Danh mục</h2>{categories().map((c) => <ActionForm key={c.id} action={saveCategory} className="inline" hidden={{ id: c.id }} submit="Đổi tên" submitClass="link"><input name="name" defaultValue={c.name} aria-label="Tên danh mục" required /></ActionForm>)}
        <details style={{ marginTop: 14 }}><summary>Thêm danh mục</summary><ActionForm action={saveCategory} reset submit="Thêm"><Field label="Tên" name="name" required /><Select label="Hình minh họa" name="art" options={ART_NAMES} /></ActionForm></details></section>
      <section className="panel"><h2>Loại cước và giá đan</h2>{strings().map((s) => <ActionForm key={s.id} action={saveString} className="inline" hidden={{ id: s.id }} submit="Lưu giá" submitClass="link"><label>{s.name}<input name="price" type="number" min="0" defaultValue={s.price} style={{ width: 140 }} required /></label></ActionForm>)}
        <details style={{ marginTop: 14 }}><summary>Thêm loại cước</summary><ActionForm action={saveString} reset submit="Thêm"><Field label="Tên cước" name="name" required /><Field label="Giá" name="price" type="number" min="0" required /></ActionForm></details></section>
    </div>
  );
}
