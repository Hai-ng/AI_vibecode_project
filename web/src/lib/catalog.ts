import "server-only";
import { all, get } from "./db";
import type { Product } from "./shop";
import { plain } from "./text.mjs";

const PER = 12;
const SORT: Record<string, string> = { gia_tang: "p.cur_price ASC", gia_giam: "p.cur_price DESC", moi: "p.created_at DESC", ban_chay: "sold DESC,p.hot DESC,p.id" };
const SOLD = "(SELECT COALESCE(SUM(i.qty),0) FROM order_items i JOIN orders o ON o.id=i.order_id WHERE i.product_id=p.id AND o.status<>'cancelled') sold";
export type Filter = { cat: string; q: string; brand: string[]; weight: string[]; grip: string[]; balance: string[]; stiffness: string[]; size: string[]; min: number; max: number; sort: string; page: number };

export const findProducts = (f: Filter) => {
  const w = ["p.active=1"], v: (string | number)[] = [];
  const inList = (col: string, xs: string[]) => { v.push(...xs); return `${col} IN(${xs.map(() => "?")})`; };
  if (f.cat) { w.push("p.category_id=?"); v.push(f.cat); }
  for (const t of plain(f.q).split(/\s+/).filter(Boolean).slice(0, 8)) { w.push("instr(p.search,?)>0"); v.push(t); }
  if (f.brand.length) w.push(inList("p.brand", f.brand));
  if (f.balance.length) w.push(inList("p.balance", f.balance));
  if (f.stiffness.length) w.push(inList("p.stiffness", f.stiffness));
  if (f.min) { w.push("p.cur_price>=?"); v.push(f.min); }
  if (f.max) { w.push("p.cur_price<=?"); v.push(f.max); }
  // Các thông số phải cùng khớp trên MỘT phiên bản còn hàng
  const vw = [f.weight.length && inList("x.weight", f.weight), f.grip.length && inList("x.grip", f.grip), f.size.length && inList("x.size", f.size)].filter(Boolean);
  if (vw.length) w.push(`EXISTS(SELECT 1 FROM variants x WHERE x.product_id=p.id AND x.stock>0 AND ${vw.join(" AND ")})`);
  const where = w.join(" AND "), total = get<{ n: number }>(`SELECT COUNT(*) n FROM product_view p WHERE ${where}`, ...v)!.n;
  const pages = Math.max(1, Math.ceil(total / PER)), page = Math.min(Math.max(1, f.page || 1), pages);
  return { total, pages, page, items: all<Product>(`SELECT p.*,${SOLD} FROM product_view p WHERE ${where} ORDER BY ${Object.hasOwn(SORT, f.sort) ? SORT[f.sort] : SORT.ban_chay} LIMIT ${PER} OFFSET ${(page - 1) * PER}`, ...v) };
};
export const popular = (n: number) => all<Product>(`SELECT p.*,${SOLD} FROM product_view p WHERE p.active=1 AND p.stock>0 ORDER BY sold DESC,p.hot DESC,p.id LIMIT ?`, n);
export const facets = (cat: string) => ({
  brands: all<{ v: string }>("SELECT DISTINCT brand v FROM products WHERE active=1 AND (?='' OR category_id=?) ORDER BY 1", cat, cat).map((r) => r.v),
  sizes: all<{ v: string }>("SELECT DISTINCT v.size v FROM variants v JOIN products p ON p.id=v.product_id WHERE p.active=1 AND p.category_id=? AND v.size<>'' ORDER BY CAST(v.size AS INTEGER),1", cat).map((r) => r.v),
});
export const bySlug = (slug: string) => get<Product>("SELECT * FROM product_view WHERE slug=? AND active=1", slug);
export const onSale = (n: number) => all<Product>("SELECT * FROM product_view WHERE active=1 AND stock>0 AND sale_price IS NOT NULL ORDER BY id DESC LIMIT ?", n);
/** Lúc đợt flash sale đang chạy kết thúc sớm nhất trong các sản phẩm đã cho */
export const saleEnds = (ids: number[]) => get<{ t: number | null }>(`SELECT MIN(ends_at) t FROM flash_sales WHERE starts_at<=unixepoch()*1000 AND ends_at>unixepoch()*1000 AND product_id IN(${ids.map(() => "?")})`, ...ids)?.t ?? null;
export const topRackets = (n: number) => all<Product>("SELECT * FROM product_view WHERE active=1 AND stock>0 AND category_id='vot' AND art='racket' ORDER BY hot DESC,id LIMIT ?", n);
