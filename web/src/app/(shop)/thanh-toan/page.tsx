import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { services } from "@/components/order-view";
import { currentUser } from "@/lib/auth";
import { payMethods } from "@/lib/config";
import { all } from "@/lib/db";
import { vnd } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import { myCart } from "@/lib/shop";

export const metadata: Metadata = { title: "Thanh toán" };
export default async function Checkout() {
  expireOrders();
  const c = await myCart(), u = await currentUser();
  if (!c.lines.length) redirect("/gio-hang");
  const addresses = u ? all<{ id: number; label: string; name: string; phone: string; address: string }>("SELECT id,label,name,phone,address FROM addresses WHERE user_id=? ORDER BY is_default DESC,id", u.id) : [];
  return (
    <div className="wrap page"><h1>Thanh toán</h1>
      {!u && <p>Bạn đang mua nhanh không cần tài khoản. <Link className="link" href="/dang-nhap?tiep=/thanh-toan">Đăng nhập</Link> để dùng sổ địa chỉ và theo dõi đơn.</p>}
      <CheckoutForm user={u} addresses={addresses} methods={payMethods()} subtotal={c.subtotal} discount={c.discount}>
        <h2>Đơn hàng</h2><ul className="items">{c.lines.map((l) => <li key={l.id}><div><b>{l.name}</b> x {l.qty}<small>{l.label}{services(l) && ` · ${services(l)}`}</small></div><span>{vnd(l.sum)}</span></li>)}</ul><Link className="link" href="/gio-hang">Sửa giỏ hàng</Link>
      </CheckoutForm>
    </div>
  );
}
