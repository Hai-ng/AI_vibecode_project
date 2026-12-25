import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsGrid } from "@/components/news-grid";
import { ProductList } from "@/components/product-list";
import { Art, Court, type SP } from "@/components/ui";
import { CATEGORY, NEWS, SHOE_SIZES } from "@/lib/content";
import { vnd } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import { categories, strings } from "@/lib/shop";

type Props = { params: Promise<{ id: string }>; searchParams: SP };
const find = async (p: Props["params"]) => { const { id } = await p; return categories().find((c) => c.id === id); };
const info = (id: string) => (Object.hasOwn(CATEGORY, id) ? CATEGORY[id] : undefined);
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const c = await find(params);
  return c ? { title: c.name, description: info(c.id)?.intro, alternates: { canonical: `/danh-muc/${c.id}` } } : {};
};
export default async function CategoryPage({ params, searchParams }: Props) {
  expireOrders();
  const c = await find(params);
  if (!c) notFound();
  const i = info(c.id), s = await searchParams, base = `/danh-muc/${c.id}`, news = NEWS.filter((n) => n.tag === i?.news);
  return (
    <>
      <section className="catbanner" style={{ "--c": i?.color ?? "#22365e" } as React.CSSProperties}><Court /><div className="wrap">
        <div><p className="crumb"><Link href="/">Trang chủ</Link> / {c.name}</p><h1>{i?.headline ?? c.name}</h1>{i && <p>{i.intro}</p>}
          <div className="acts"><a className="btn light" href="#san-pham">Xem sản phẩm</a><Link className="btn line-light" href="/tu-van">Nhờ tư vấn</Link></div></div>
        <Art art={c.art} a={i?.a ?? "#ffffff"} b={i?.b ?? "#f7853d"} />
      </div></section>
      <div className="wrap page">
        {!!i?.needs.length && <section className="needs" aria-label="Chọn nhanh">{i.needs.map((n) => <Link key={n.title} href={`${base}?${n.query}#san-pham`}><b>{n.title}</b><span>{n.text}</span></Link>)}</section>}
        <h2 style={{ marginBottom: 18 }}>{c.name}</h2>
        <ProductList base={base} cat={c.id} s={s} />
        {c.id === "vot" && <section className="service-band"><div><h2>Đan cước khi mua vợt</h2><p>Chọn loại cước và mức căng từ 9 đến 13 kg ngay trên trang sản phẩm.</p><div className="acts"><Link className="btn" href="/tu-van">Đặt lịch căng vợt</Link><Link className="btn ghost" href="/so-sanh">So sánh vợt</Link></div></div>
          <table className="spec"><tbody><tr><th scope="row">Không đan</th><td>0đ</td></tr>{strings().map((x) => <tr key={x.id}><th scope="row">{x.name}</th><td>+{vnd(x.price)}</td></tr>)}</tbody></table></section>}
        {c.id === "giay" && <section className="service-band"><div><h2>Bảng size tham khảo</h2><p>Mỗi hãng có bảng size riêng, nên kích thước thật có thể lệch. Nếu số đo nằm giữa hai size, hãy hỏi cửa hàng trước khi đặt.</p><Link className="btn" href="/cua-hang">Tìm cửa hàng để thử</Link></div>
          <table className="spec"><thead><tr><th scope="col">Size EU</th><th scope="col">Chiều dài chân (cm)</th></tr></thead><tbody>{SHOE_SIZES.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></section>}
        {i && <section className="band"><h2>Cách chọn và sử dụng</h2><div className="guide">{i.guide.map((g) => <div key={g.title}><h3>{g.title}</h3><p>{g.text}</p></div>)}</div></section>}
        {i && <section className="faq"><h2>Câu hỏi thường gặp</h2>{i.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
        {news.length > 0 && <section className="band"><h2>Bài viết liên quan</h2><NewsGrid items={news} /></section>}
      </div>
    </>
  );
}
