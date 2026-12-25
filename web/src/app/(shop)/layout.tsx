import { Heart, Phone, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { MiniCart } from "@/components/mini-cart";
import { Nav } from "@/components/nav";
import { currentUser } from "@/lib/auth";
import { CATEGORY, HOTLINE, POLICIES } from "@/lib/content";
import { demo } from "@/lib/config";
import { drawArt } from "@/lib/art";
import { vnd } from "@/lib/format";
import { categories, myCart, wished } from "@/lib/shop";

// Mọi trang đọc cookie và cơ sở dữ liệu khi có yêu cầu, không dựng sẵn lúc build
export const dynamic = "force-dynamic";
export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const u = await currentUser(), cart = await myCart(), likes = wished(u?.id).size, tel = `tel:${HOTLINE.replace(/ /g, "")}`;
  const cats = categories().map((c) => [`/danh-muc/${c.id}`, CATEGORY[c.id]?.short ?? c.name] as const);
  const links = [["/", "Trang chủ"] as const, ...cats, ["/tin-tuc", "Tin tức"] as const, ["/cua-hang", "Cửa hàng"] as const, ["/gioi-thieu", "Giới thiệu"] as const, ["/lien-he", "Liên hệ"] as const];
  const account = !u ? ["/dang-nhap", "Đăng nhập"] as const : u.role === "customer" ? ["/tai-khoan", "Tài khoản"] as const : ["/quan-tri", "Quản trị"] as const;
  return (
    <>
      <a className="skip" href="#main">Đến nội dung chính</a>
      {demo() && <p className="demo" role="note">Bản chạy thử: sản phẩm và giá là dữ liệu mẫu, đơn hàng sẽ không được giao. Vui lòng không nhập thông tin thật.</p>}
      <header className="top">
        <Nav links={links} account={account}>
          <Link className="logo" href="/" aria-label="Fox Shop, trang chủ"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#16233f" /><path d="M7 7l9 6h8l9-6-1 15-12 12L8 22z" fill="#f26a1b" /><path d="M8 22l7-2 5 8 5-8 7 2-12 12z" fill="#fff" /><path d="M10 11l4.500 3-3.500 3zM30 11l-4.500 3 3.500 3z" fill="#16233f" /><circle cx="15.200" cy="19" r="1.500" fill="#16233f" /><circle cx="24.800" cy="19" r="1.500" fill="#16233f" /><path d="M17.800 31h4.400L20 34z" fill="#16233f" /></svg><b>Fox Shop</b></Link>
          <form className="search" role="search" action="/san-pham"><input name="q" type="search" placeholder="Tìm vợt, giày, balo…" aria-label="Tìm kiếm sản phẩm" /><button className="btn"><Search aria-hidden="true" /><span>Tìm kiếm</span></button></form>
          <ThemeToggle className="icon" />
          <Link className={`account ${u ? "on" : ""}`} href={account[0]} aria-label={u ? `${account[1]}: ${u.name}` : account[1]}><User aria-hidden="true" /><span>{account[1]}</span></Link>
          <Link className="icon" href="/tai-khoan/yeu-thich" aria-label={`Sản phẩm yêu thích, ${likes}`}><Heart aria-hidden="true" /><i>{likes}</i></Link>
          <Link className="icon" href="/gio-hang" aria-label={`Giỏ hàng, ${cart.count} sản phẩm`}><ShoppingBag aria-hidden="true" /><i id="cartN">{cart.count}</i></Link>
        </Nav>
        <MiniCart count={cart.count} total={vnd(cart.subtotal)} lines={cart.lines.map((l) => ({ id: l.id, name: l.name, qty: l.qty, image: l.image, svg: drawArt(l.art, l.color_a, l.color_b), label: [l.label, l.string_name && `cước ${l.string_name}`].filter(Boolean).join(", ") }))} />
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <div><h3>Fox Shop</h3><p>12 Đường Mẫu, Hà Nội<br />hello@example.com<br />Mở cửa 8:30 đến 21:30 hằng ngày</p></div>
          <div className="footlinks"><h3>Danh mục</h3>{cats.map(([to, t]) => <Link key={to} href={to}>{t}</Link>)}<Link href="/san-pham">Tất cả sản phẩm</Link></div>
          <div className="footlinks"><h3>Hướng dẫn khách hàng</h3>{POLICIES.map((p) => <Link key={p.slug} href={`/chinh-sach/${p.slug}`}>{p.title}</Link>)}</div>
          <div><h3>Hỗ trợ</h3><a href={tel}>Tư vấn: {HOTLINE}</a><Link href="/tu-van">Đặt lịch căng vợt</Link><Link href="/so-sanh">So sánh vợt</Link><Link href="/cua-hang">Tìm cửa hàng</Link><Link href="/gioi-thieu">Giới thiệu</Link><Link href="/lien-he">Liên hệ</Link></div>
        </div>
        <p className="note wrap">Bản mẫu: giá, địa chỉ, số điện thoại và chính sách là dữ liệu minh họa. Hình sản phẩm là tranh vẽ và mô hình 3D minh họa.</p>
      </footer>
      <a className="call" href={tel} aria-label="Gọi tư vấn"><Phone aria-hidden="true" /></a>
    </>
  );
}
