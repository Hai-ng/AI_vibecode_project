import type { Metadata } from "next";
import Link from "next/link";
import { applyVoucher, changeItem } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { services } from "@/components/order-view";
import { Pic } from "@/components/ui";
import { vnd } from "@/lib/format";
import { expireOrders } from "@/lib/orders";
import { myCart, shortages } from "@/lib/shop";

export const metadata: Metadata = { title: "Giỏ hàng" };
export default async function Cart() {
  expireOrders();
  const c = await myCart(), miss = shortages(c.lines);
  if (!c.lines.length) return <div className="wrap page empty"><h1>Giỏ hàng trống</h1><p>Chọn vợt, giày hoặc phụ kiện để bắt đầu.</p><Link className="btn" href="/san-pham">Xem sản phẩm</Link></div>;
  return (
    <div className="wrap page"><h1>Giỏ hàng</h1>
      <div className="split">
        <div>{c.lines.map((l) => (
          <div className="cartline" key={l.id}>
            <Link className="im" href={`/san-pham/${l.slug}`} aria-hidden="true" tabIndex={-1}><Pic p={l} /></Link>
            <div><Link href={`/san-pham/${l.slug}`}><b>{l.name}</b></Link><small>{l.label}</small>{services(l) && <small>{services(l)}{l.string_price > 0 && ` (+${vnd(l.string_price)}/cây)`}</small>}
              <div className="acts">
                <ActionForm action={changeItem} className="qty" hidden={{ id: l.id }}><button name="qty" value={l.qty - 1} aria-label={`Bớt một ${l.name}`}>−</button><b>{l.qty}</b><button name="qty" value={l.qty + 1} aria-label={`Thêm một ${l.name}`}>+</button></ActionForm>
                <ActionForm action={changeItem} className="" hidden={{ id: l.id, qty: 0 }} submit="Xóa" submitClass="link" submitProps={{ "aria-label": `Xóa ${l.name}` }} />
              </div></div>
            <b>{vnd(l.sum)}</b>
          </div>
        ))}</div>
        <aside className="panel sum"><h2>Tóm tắt</h2>
          {c.voucher ? <ActionForm action={applyVoucher} className="" hidden={{ do: "bo" }} submit="Bỏ mã" submitClass="link"><span className="state">{c.voucher}</span> </ActionForm>
            : <ActionForm action={applyVoucher} className="inline" submit="Áp dụng" submitClass="btn small ghost"><label>Mã giảm giá<input name="code" required autoComplete="off" /></label></ActionForm>}
          {c.voucherError && <p className="msg bad">{c.voucherError}</p>}
          <dl><dt>Tạm tính</dt><dd>{vnd(c.subtotal)}</dd>{c.discount > 0 && <><dt>Giảm giá</dt><dd>-{vnd(c.discount)}</dd></>}<dt className="tot">Tổng tiền hàng</dt><dd className="tot">{vnd(c.subtotal - c.discount)}</dd></dl>
          {miss.map((m) => <p className="msg bad" key={m.name}>{m.name}: bạn chọn {m.need}, còn {m.have}.</p>)}
          {miss.length || c.voucherError ? <p className="mut">Điều chỉnh giỏ hàng để tiếp tục thanh toán.</p> : <Link className="btn wide" href="/thanh-toan">Thanh toán</Link>}
          <p className="mut">Phí giao hàng tính ở bước sau.</p>
        </aside>
      </div>
    </div>
  );
}
