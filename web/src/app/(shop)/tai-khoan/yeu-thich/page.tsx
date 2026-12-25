import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { all } from "@/lib/db";
import type { Product } from "@/lib/shop";

export const metadata: Metadata = { title: "Sản phẩm yêu thích" };
export default async function Wishlist() {
  const u = await requireUser("/tai-khoan/yeu-thich"), list = all<Product>("SELECT p.* FROM wishlist w JOIN product_view p ON p.id=w.product_id WHERE w.user_id=? AND p.active=1 ORDER BY w.rowid DESC", u.id);
  return <><h1>Yêu thích</h1><br />{list.length ? <div className="grid">{list.map((p) => <Card key={p.id} p={p} on back="/tai-khoan/yeu-thich" />)}</div> : <div className="empty"><p>Bấm hình trái tim ở sản phẩm để lưu vào đây.</p><Link className="btn" href="/san-pham">Xem sản phẩm</Link></div>}</>;
}
