import Link from "next/link";
import { ViewTransition } from "react";
import { ActionForm } from "@/components/action-form";
import { toggleWish } from "@/actions/account";
import { drawArt } from "@/lib/art";
import { vnd } from "@/lib/format";
import type { Product } from "@/lib/shop";

export type SP = Promise<Record<string, string | string[] | undefined>>;
export const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
export const many = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);

const TINTS = ["#eef2f8", "#fff3ea", "#e6ecf6", "#f6f3f0"];
export const tint = (i: number) => ({ "--t": TINTS[i % 4] }) as React.CSSProperties;
export const Art = ({ art, a, b }: { art: string; a: string; b: string }) => <span className="art" dangerouslySetInnerHTML={{ __html: drawArt(art, a, b) }} />;
export const Pic = ({ p }: { p: { art: string; color_a: string; color_b: string; image: string | null } }) =>
  // eslint-disable-next-line @next/next/no-img-element -- ảnh người dùng tải lên, phục vụ từ /anh
  p.image ? <img className="photo" src={`/anh/${p.image}`} alt="" loading="lazy" /> : <Art art={p.art} a={p.color_a} b={p.color_b} />;
export const Price = ({ p }: { p: Product }) => <div className="price"><b>{vnd(p.cur_price)}</b>{p.was_price > p.cur_price && <s>{vnd(p.was_price)}</s>}</div>;
const heart = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z" /></svg>;
export const Heart = ({ p, on, back }: { p: Product; on: boolean; back: string }) => (
  <ActionForm action={toggleWish} className="favform" hidden={{ id: p.id, back }} submit={heart} submitClass="fav" submitProps={{ "aria-pressed": on, "aria-label": `Yêu thích ${p.name}` }} />
);
/** Ảnh chuyển mượt từ danh sách sang trang chi tiết. Mỗi sản phẩm chỉ được có một khung như vậy trên một trang. */
export const Morph = ({ id, children }: { id: number; children: React.ReactNode }) => <ViewTransition name={`sp-${id}`} share="auto" default="none">{children}</ViewTransition>;
export const Card = ({ p, on, back, morph }: { p: Product; on: boolean; back: string; morph?: boolean }) => {
  const im = <Link className="im" href={`/san-pham/${p.slug}`} tabIndex={-1} aria-hidden="true"><Pic p={p} /></Link>, chips = [p.balance, p.stiffness && `Đũa ${p.stiffness.toLowerCase()}`].filter(Boolean);
  return (
  <article className="card" style={tint(p.id)}>
    {morph ? <Morph id={p.id}>{im}</Morph> : im}
    <div className="tag">
      {p.sale_price && <b>Flash sale</b>}
      {p.was_price > p.cur_price && <b>-{Math.round(100 - (p.cur_price / p.was_price) * 100)}%</b>}
      {!!p.hot && <b className="hot">Bán chạy</b>}
    </div>
    <Heart p={p} on={on} back={back} />
    <h3><Link href={`/san-pham/${p.slug}`}>{p.name}</Link></h3>
    {chips.length > 0 && <p className="chipset">{chips.join(" · ")}</p>}
    <Price p={p} />
    <Link className="add" href={`/san-pham/${p.slug}`}>{p.stock ? "Chọn mua" : "Tạm hết hàng"}</Link>
  </article>
  );
};
export const Stars = ({ n }: { n: number }) => <span className="stars" role="img" aria-label={`${n} trên 5 sao`}>{"★".repeat(Math.round(n))}{"☆".repeat(5 - Math.round(n))}</span>;
export const Field = ({ label, full, ...p }: { label: string; full?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className={full ? "full" : undefined}>{label}<input {...p} /></label>
);
export const Select = ({ label, options, full, ...p }: { label: string; full?: boolean; options: readonly (string | readonly [string, string])[] } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <label className={full ? "full" : undefined}>{label}<select {...p}>{options.map((o) => { const [v, t] = typeof o === "string" ? [o, o] : o; return <option key={v} value={v}>{t}</option>; })}</select></label>
);
export const TENSIONS = Array.from({ length: 9 }, (_, i) => { const n = 9 + i / 2; return [String(n), `${n.toLocaleString("vi-VN")} kg`] as const; });
export const Pager = ({ page, pages, href }: { page: number; pages: number; href: (n: number) => string }) =>
  pages > 1 && <nav className="pager" aria-label="Phân trang">{page > 1 && <Link href={href(page - 1)}>Trang trước</Link>}<span>Trang {page}/{pages}</span>{page < pages && <Link href={href(page + 1)}>Trang sau</Link>}</nav>;
/** Mặt sân đôi đúng tỉ lệ 13,4 x 6,1 m, dựng phối cảnh bằng CSS */
export const Court = () => <div className="court3d" aria-hidden="true"><svg viewBox="0 0 610 1340"><path d="M2 2H608V1338H2ZM46 2V1338M564 2V1338M305 2V472M305 868V1338" fill="none" stroke="#fff" strokeWidth="4" /><path d="M0 5H610M2 76H608M2 1264H608M2 472H608M2 868H608M2 670H608" fill="none" stroke="#fff" strokeWidth="9" /></svg></div>;
