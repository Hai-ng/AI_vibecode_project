import Link from "next/link";
import { BALANCES, GRIPS, STIFFNESS, WEIGHTS } from "@/lib/content";
import type { Filter } from "@/lib/catalog";

const Group = ({ title, name, list, on }: { title: string; name: string; list: readonly string[]; on: string[] }) =>
  list.length > 0 && <fieldset><legend>{title}</legend>{list.map((v) => <label key={v} className="check"><input type="checkbox" name={name} value={v} defaultChecked={on.includes(v)} /> {v}</label>)}</fieldset>;
/** Form GET: bộ lọc nằm trên URL nên chia sẻ và quay lại được */
export const Filters = ({ f, base, brands, sizes }: { f: Filter; base: string; brands: string[]; sizes: string[] }) => (
  <aside className="filters">
    <input type="checkbox" id="loc" className="sr" /><label htmlFor="loc" className="toggle">Bộ lọc</label>
    <form action={`${base}#san-pham`} key={JSON.stringify(f)}>
      {f.q && <input type="hidden" name="q" value={f.q} />}{f.sort && <input type="hidden" name="sapxep" value={f.sort} />}
      <Group title="Thương hiệu" name="hang" list={brands} on={f.brand} />
      {f.cat === "vot" && <><Group title="Trọng lượng" name="u" list={WEIGHTS} on={f.weight} /><Group title="Chu vi cán" name="g" list={GRIPS} on={f.grip} /><Group title="Điểm cân bằng" name="canbang" list={BALANCES} on={f.balance} /><Group title="Độ cứng đũa" name="cung" list={STIFFNESS} on={f.stiffness} /></>}
      <Group title="Size" name="size" list={sizes} on={f.size} />
      <fieldset><legend>Khoảng giá (đồng)</legend><div className="two"><input type="number" name="tu" min="0" step="1000" placeholder="Từ" aria-label="Giá từ" defaultValue={f.min || ""} /><input type="number" name="den" min="0" step="1000" placeholder="Đến" aria-label="Giá đến" defaultValue={f.max || ""} /></div></fieldset>
      <button className="btn wide">Áp dụng</button><p><Link className="link" href={`${base}#san-pham`}>Xóa bộ lọc</Link></p>
    </form>
  </aside>
);
