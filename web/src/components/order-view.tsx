import { PAY, SHIPPING, STRINGING } from "@/lib/content";
import { kg, vnd } from "@/lib/format";
import { type Item, itemsOf, type Order } from "@/lib/orders";

export const services = (i: { string_name: string | null; tension: number | null; wrap: number; logo: number }) =>
  [i.string_name && `Cước ${i.string_name}, ${kg(i.tension!)}`, i.wrap && "Quấn cán", i.logo && "Sơn logo"].filter(Boolean).join(", ");
/** Sản phẩm, tổng tiền và nơi nhận; extra chèn thao tác riêng cho từng sản phẩm */
export function OrderView({ o, extra }: { o: Order; extra?: (i: Item) => React.ReactNode }) {
  return (
    <>
      <ul className="items">{itemsOf(o.id).map((i) => (
        <li key={i.id}><div><b>{i.name}</b> x {i.qty}<small>{i.variant}{services(i) && ` · ${services(i)}`}{i.string_status && o.status !== "cancelled" && ` · ${STRINGING[i.string_status]}`}</small>{extra?.(i)}</div><span>{vnd((i.unit_price + i.string_price) * i.qty)}</span></li>
      ))}</ul>
      <dl><dt>Tạm tính</dt><dd>{vnd(o.subtotal)}</dd>{o.discount > 0 && <><dt>Mã {o.voucher_code}</dt><dd>-{vnd(o.discount)}</dd></>}<dt>Phí giao hàng</dt><dd>{vnd(o.ship_fee)}</dd><dt className="tot">Tổng cộng</dt><dd className="tot">{vnd(o.total)}</dd></dl>
      <p className="mut">{o.name}, {o.phone}<br />{o.address}<br />{PAY[o.pay_method]}{o.paid_at ? " (đã thanh toán)" : ""} · {SHIPPING[o.ship_method as keyof typeof SHIPPING]?.name}{o.tracking && `, mã vận đơn ${o.tracking}`}{o.note && <><br />Ghi chú: {o.note}</>}</p>
    </>
  );
}
