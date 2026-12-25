import Link from "next/link";
import { Filters } from "@/components/filters";
import { Card, many, one, Pager } from "@/components/ui";
import { currentUser } from "@/lib/auth";
import { facets, type Filter, findProducts, popular } from "@/lib/catalog";
import { wished } from "@/lib/shop";

const SORTS = [["ban_chay", "Bán chạy"], ["moi", "Mới nhất"], ["gia_tang", "Giá tăng dần"], ["gia_giam", "Giá giảm dần"]];
/** Bộ lọc, sắp xếp và lưới sản phẩm; dùng cho trang danh mục và trang tìm kiếm */
export async function ProductList({ base, cat = "", s }: { base: string; cat?: string; s: Record<string, string | string[] | undefined> }) {
  const n = (k: string) => Math.max(0, Math.floor(Number(one(s[k])) || 0));
  const f: Filter = { cat, q: one(s.q).trim().slice(0, 100), brand: many(s.hang), weight: many(s.u), grip: many(s.g), balance: many(s.canbang), stiffness: many(s.cung), size: many(s.size), min: n("tu"), max: n("den"), sort: one(s.sapxep), page: n("trang") };
  const r = findProducts(f), on = wished((await currentUser())?.id);
  const href = (change: Record<string, string>) => {
    const p = new URLSearchParams(Object.entries(s).flatMap(([k, v]) => many(v).map((x) => [k, x])));
    p.delete("trang");
    for (const [k, v] of Object.entries(change)) p.set(k, v);
    return `${base}?${p}#san-pham`;
  };
  const back = href(f.page > 1 ? { trang: String(f.page) } : {});
  return (
    <div className="list" id="san-pham">
      <Filters f={f} base={base} {...facets(cat)} />
      <div>
        <div className="tools"><span>{r.total} sản phẩm</span><div className="pills" style={{ margin: 0 }}>{SORTS.map(([k, t]) => <Link key={k} href={href({ sapxep: k })} aria-current={(f.sort || "ban_chay") === k ? "true" : undefined}>{t}</Link>)}</div></div>
        {r.total ? <div className="grid">{r.items.map((p) => <Card key={p.id} p={p} on={on.has(p.id)} back={back} morph />)}</div> : (
          <>
            <div className="empty"><h2>Không tìm thấy sản phẩm phù hợp</h2><p>Thử bớt điều kiện lọc hoặc dùng từ khóa khác.</p><Link className="btn" href={`${base}#san-pham`}>Xóa bộ lọc</Link></div>
            <h2>Sản phẩm được quan tâm</h2><br /><div className="grid">{popular(3).map((p) => <Card key={p.id} p={p} on={on.has(p.id)} back={back} morph />)}</div>
          </>
        )}
        <Pager page={r.page} pages={r.pages} href={(x) => href({ trang: String(x) })} />
      </div>
    </div>
  );
}
