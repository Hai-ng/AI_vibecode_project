import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProductList } from "@/components/product-list";
import { many, one, type SP } from "@/components/ui";
import { expireOrders } from "@/lib/orders";
import { categories } from "@/lib/shop";

export const metadata: Metadata = { title: "Tất cả sản phẩm" };
export default async function All({ searchParams }: { searchParams: SP }) {
  expireOrders();
  const { loai, ...s } = await searchParams, q = one(s.q).trim();
  // Địa chỉ kiểu cũ ?loai=vot chuyển về trang danh mục
  if (categories().some((c) => c.id === one(loai))) redirect(`/danh-muc/${one(loai)}?${new URLSearchParams(Object.entries(s).flatMap(([k, v]) => many(v).map((x) => [k, x])))}`);
  return <div className="wrap page"><h1>{q ? `Kết quả cho “${q}”` : "Tất cả sản phẩm"}</h1><ProductList base="/san-pham" s={s} /></div>;
}
