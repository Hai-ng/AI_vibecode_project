import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { all, get, run } from "./db";
import { variantLabel } from "./format";

export type Product = {
  id: number; slug: string; name: string; brand: string; category_id: string; description: string; hot: number; active: number; art: string; color_a: string; color_b: string;
  image: string | null; balance: string | null; stiffness: string | null; tension: number | null; price: number; old_price: number; cur_price: number; was_price: number; sale_price: number | null;
  stock: number; rating: number | null; review_count: number;
};
export type Variant = { id: number; product_id: number; sku: string; color: string; weight: string; grip: string; size: string; stock: number; low_stock: number };
export type Str = { id: number; name: string; price: number };
export type Category = { id: string; name: string; art: string };

export const categories = () => all<Category>("SELECT * FROM categories ORDER BY sort,name");
export const strings = () => all<Str>("SELECT * FROM strings ORDER BY price");
export const variantsOf = (id: number) => all<Variant>("SELECT * FROM variants WHERE product_id=? ORDER BY id", id);

export type VoucherRow = { code: string; kind: string; value: number; max_discount: number; min_order: number; usage_limit: number; used: number; starts_at: number; ends_at: number; active: number };
export const checkVoucher = (code: string, subtotal: number): { discount: number; error?: string } => {
  const v = get<VoucherRow>("SELECT * FROM vouchers WHERE code=?", code), now = Date.now();
  if (!v || !v.active) return { discount: 0, error: "Mã giảm giá không tồn tại." };
  if (now < v.starts_at) return { discount: 0, error: "Mã giảm giá chưa bắt đầu." };
  if (now >= v.ends_at) return { discount: 0, error: "Mã giảm giá đã hết hạn." };
  if (v.usage_limit && v.used >= v.usage_limit) return { discount: 0, error: "Mã giảm giá đã hết lượt dùng." };
  if (subtotal < v.min_order) return { discount: 0, error: `Đơn cần từ ${v.min_order.toLocaleString("vi-VN")}đ để dùng mã này.` };
  let d = v.kind === "percent" ? Math.floor((subtotal * v.value) / 100) : v.value;
  if (v.max_discount) d = Math.min(d, v.max_discount);
  return { discount: Math.min(d, subtotal) };
};

export type Line = {
  id: number; qty: number; variant_id: number; product_id: number; slug: string; name: string; art: string; color_a: string; color_b: string; image: string | null; label: string;
  unit: number; string_name: string | null; string_price: number; tension: number | null; wrap: number; logo: number; stock: number; active: number; sum: number;
};
export const CART = "sc_cart";
export const readCart = (cartId?: string) => {
  const rows = cartId ? all<Line & Variant>(
    `SELECT c.id,c.qty,c.variant_id,c.tension,c.wrap,c.logo,v.product_id,v.color,v.weight,v.grip,v.size,v.stock,p.slug,p.name,p.art,p.color_a,p.color_b,p.image,p.active,p.cur_price unit,s.name string_name,COALESCE(s.price,0) string_price
     FROM cart_items c JOIN variants v ON v.id=c.variant_id JOIN product_view p ON p.id=v.product_id LEFT JOIN strings s ON s.id=c.string_id WHERE c.cart_id=? ORDER BY c.id`, cartId) : [];
  const lines: Line[] = rows.map((r) => ({ ...r, label: variantLabel(r), sum: (r.unit + r.string_price) * r.qty }));
  const subtotal = lines.reduce((s, l) => s + l.sum, 0);
  const voucher = cartId ? get<{ voucher_code: string | null }>("SELECT voucher_code FROM carts WHERE id=?", cartId)?.voucher_code ?? null : null;
  const v = voucher ? checkVoucher(voucher, subtotal) : { discount: 0 };
  return { id: cartId, lines, count: lines.reduce((s, l) => s + l.qty, 0), subtotal, voucher, voucherError: "error" in v ? v.error : undefined, discount: v.discount };
};
export const myCart = cache(async () => readCart((await cookies()).get(CART)?.value));

/** Nhóm số lượng theo biến thể: cùng một vợt có thể nằm ở nhiều dòng khác cấu hình đan */
export const shortages = (lines: Line[]) => {
  const need = new Map<number, number>();
  for (const l of lines) need.set(l.variant_id, (need.get(l.variant_id) ?? 0) + l.qty);
  return lines.filter((l, i) => lines.findIndex((x) => x.variant_id === l.variant_id) === i && (!l.active || need.get(l.variant_id)! > l.stock))
    .map((l) => ({ name: `${l.name} (${l.label})`, need: need.get(l.variant_id)!, have: l.active ? l.stock : 0 }));
};
export const wished = (userId?: number) => new Set(userId ? all<{ product_id: number }>("SELECT product_id FROM wishlist WHERE user_id=?", userId).map((r) => r.product_id) : []);
export const clearOldCarts = () => run("DELETE FROM carts WHERE updated_at<?", Date.now() - 60 * 864e5);
