import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toggleCompare } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { BuyBox } from "@/components/buy-box";
import { RacketView } from "@/components/racket-view";
import { Heart, Morph, Pic, Price, Stars, tint } from "@/components/ui";
import { drawArt } from "@/lib/art";
import { currentUser } from "@/lib/auth";
import { bySlug } from "@/lib/catalog";
import { all } from "@/lib/db";
import { day, kg } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import { categories, strings, variantsOf, wished } from "@/lib/shop";

type Props = { params: Promise<{ slug: string }> };
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
};
export default async function Detail({ params }: Props) {
  expireOrders();
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const u = await currentUser(), racket = p.category_id === "vot", cat = categories().find((c) => c.id === p.category_id), url = `/san-pham/${p.slug}`;
  const compared = ((await cookies()).get("sc_compare")?.value ?? "").split(",").includes(String(p.id));
  const reviews = all<{ id: number; name: string; rating: number; body: string; created_at: number }>("SELECT r.id,r.rating,r.body,r.created_at,u.name FROM reviews r JOIN users u ON u.id=r.user_id WHERE r.product_id=? ORDER BY r.id DESC LIMIT 50", p.id);
  const spec = [["Thương hiệu", p.brand], ["Điểm cân bằng", p.balance], ["Độ cứng đũa", p.stiffness], ["Mức căng khuyến nghị", p.tension && kg(p.tension)]].filter(([, v]) => v);
  return (
    <div className="wrap page">
      <p className="crumb"><Link href="/">Trang chủ</Link> / <Link href={`/danh-muc/${p.category_id}`}>{cat?.name}</Link></p>
      <div className="detail">
        <Morph id={p.id}><div className="im" style={tint(p.id)}>{racket && p.art === "racket" && !p.image ? <RacketView svg={drawArt("racket", p.color_a, p.color_b)} a={p.color_a} b={p.color_b} label={`Hình dựng 3D minh họa ${p.name}`} hint="Hình dựng minh họa. Kéo để xoay" /> : <Pic p={p} />}</div></Morph>
        <div>
          <div style={{ position: "relative", paddingRight: 52 }}><h1>{p.name}</h1><Heart p={p} on={wished(u?.id).has(p.id)} back={url} /></div>
          {p.review_count > 0 && <p><Stars n={p.rating!} /> <a href="#danh-gia">{p.review_count} đánh giá</a></p>}
          <Price p={p} />{p.sale_price && <p className="mut">Giá flash sale, có thời hạn.</p>}
          <p>{p.description}</p>
          <table className="spec"><tbody>{spec.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
          <BuyBox variants={variantsOf(p.id)} strings={racket ? strings() : []} price={p.cur_price} racket={racket} tension={p.tension ?? 10.5} />
          {racket && <div className="acts"><ActionForm action={toggleCompare} className="" hidden={{ id: p.id }} submit={compared ? "Bỏ khỏi so sánh" : "Thêm vào so sánh"} submitClass="link" /><Link className="link" href="/so-sanh">Xem bảng so sánh</Link></div>}
        </div>
      </div>
      <section className="band" id="danh-gia"><h2>Đánh giá</h2>
        {reviews.length ? reviews.map((r) => <article className="review" key={r.id}><Stars n={r.rating} /><p>{r.body}</p><small>{r.name}, {day(r.created_at)} · Đã mua hàng</small></article>) : <p className="mut">Chưa có đánh giá. Khách đã mua sản phẩm có thể viết đánh giá trong mục Tài khoản.</p>}
      </section>
    </div>
  );
}
