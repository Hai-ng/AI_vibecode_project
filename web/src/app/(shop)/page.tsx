import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { Hero } from "@/components/hero";
import { NewsGrid } from "@/components/news-grid";
import { TensionLab } from "@/components/tension-lab";
import { Art, Card, Court } from "@/components/ui";
import { drawArt } from "@/lib/art";
import { currentUser } from "@/lib/auth";
import { onSale, popular, saleEnds, topRackets } from "@/lib/catalog";
import { CATEGORY, HOTLINES, NEWS } from "@/lib/content";
import { vnd } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import { categories, wished } from "@/lib/shop";

export default async function Home() {
  expireOrders();
  const on = wished((await currentUser())?.id), sale = onSale(4), ends = sale.length ? saleEnds(sale.map((p) => p.id)) : null;
  const rackets = topRackets(6).map((p) => ({ id: p.id, name: p.name, to: `/san-pham/${p.slug}`, price: vnd(p.cur_price), spec: [p.balance, p.stiffness && `đũa ${p.stiffness.toLowerCase()}`].filter(Boolean).join(", "), a: p.color_a, b: p.color_b, svg: drawArt("racket", p.color_a, p.color_b) }));
  return (
    <>
      <Hero items={rackets} court={<Court />} />
      <section className="help"><div className="wrap">{HOTLINES.slice(0, 3).map(([t, n]) => <a key={n} href={`tel:${n.replace(/ /g, "")}`}><span>{t}</span><b>{n}</b></a>)}<Link href="/cua-hang"><span>Xem hệ thống cửa hàng</span><b>Hà Nội và TP.HCM</b></Link></div></section>
      <section className="band wrap reveal"><h2>Danh mục sản phẩm</h2><div className="cats">{categories().map((c) => <Link key={c.id} href={`/danh-muc/${c.id}`} style={{ "--c": CATEGORY[c.id]?.color ?? "#22365e" } as React.CSSProperties}><b>{CATEGORY[c.id]?.short ?? c.name}</b><small>{CATEGORY[c.id]?.headline}</small><Art art={c.art} a={CATEGORY[c.id]?.a ?? "#ffffff"} b={CATEGORY[c.id]?.b ?? "#f7853d"} /></Link>)}</div></section>
      {sale.length > 0 && <section className="sale"><div className="wrap"><div className="head"><h2>Flash sale</h2>{ends && <div className="timer"><span>Kết thúc sau</span><Countdown until={ends} /></div>}</div><div className="grid four swipe">{sale.map((p) => <Card key={p.id} p={p} on={on.has(p.id)} back="/" />)}</div></div></section>}
      <section className="band wrap"><div className="head"><h2>Sản phẩm nổi bật</h2><Link className="link" href="/san-pham">Xem tất cả sản phẩm</Link></div><div className="grid four swipe">{popular(8).map((p) => <Card key={p.id} p={p} on={on.has(p.id)} back="/" />)}</div></section>
      <TensionLab />
      <section className="contact"><div className="wrap"><div><h2>Chưa biết chọn gì?</h2><p>Cho chúng tôi biết trình độ, lối chơi và ngân sách. Nhân viên sẽ gọi lại để giúp bạn chọn.</p></div><div className="acts" style={{ alignItems: "center" }}><Link className="btn dark" href="/tu-van">Nhận tư vấn</Link><Link className="btn light" href="/tu-van">Đặt lịch căng vợt</Link></div></div></section>
      <section className="band wrap reveal"><div className="head"><h2>Tin tức và kiến thức</h2><Link className="link" href="/tin-tuc">Xem tất cả bài viết</Link></div><NewsGrid items={NEWS.slice(0, 3)} /></section>
    </>
  );
}
