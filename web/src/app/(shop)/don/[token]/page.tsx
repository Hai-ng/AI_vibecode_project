import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cancelMine } from "@/actions/account";
import { claimTransfer, switchToCod } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { Countdown } from "@/components/countdown";
import { OrderView } from "@/components/order-view";
import type { SP } from "@/components/ui";
import { bank, demoPay } from "@/lib/config";
import { HOTLINE, STATUS } from "@/lib/content";
import { vnd, when } from "@/lib/format";
import { mailReady } from "@/lib/mail";
import { orderByToken } from "@/lib/orders";

export const metadata: Metadata = { title: "Đơn hàng", robots: { index: false }, referrer: "no-referrer" };
const NOTE: Partial<Record<keyof typeof STATUS, string>> = {
  pending_transfer: "Quản trị viên sẽ kiểm tra tài khoản và xác nhận. Đơn được giữ hàng cho tới khi có kết quả.",
  pending_confirm: "Cửa hàng đã nhận đơn và sẽ xác nhận sớm.", processing: "Cửa hàng đang chuẩn bị hàng.", shipping: "Đơn đang trên đường tới bạn.", completed: "Cảm ơn bạn đã mua hàng.",
};
export default async function OrderPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: SP }) {
  const o = orderByToken((await params).token);
  if (!o) notFound();
  const wait = o.status === "pending_payment", b = bank(), hidden = { token: o.token };
  return (
    <div className="wrap page narrow stack">
      <div><h1>{wait ? "Hoàn tất thanh toán" : o.status === "cancelled" ? "Đơn đã hủy" : `Đơn hàng ${o.code}`}</h1>
        <p>Mã đơn <b>{o.code}</b>, đặt lúc {when(o.created_at)} <span className={`state ${o.status}`}>{STATUS[o.status]}</span></p>
        <p>{o.status === "cancelled" ? `Lý do: ${o.cancel_reason}.${o.paid_at ? ` Đơn đã thanh toán, vui lòng gọi ${HOTLINE} để được hoàn tiền.` : ""}` : NOTE[o.status]}</p></div>
      {wait && (
        <section className="panel">
          {(await searchParams).loi && <p className="msg bad" role="alert">Thanh toán chưa thành công. Bạn có thể thử lại, hàng vẫn được giữ.</p>}
          <p>Hàng được giữ trong <Countdown until={o.expires_at!} />Quá thời gian này đơn sẽ tự hủy.</p>
          {o.pay_method === "transfer" ? (b && <>
            <h2>Chuyển khoản</h2>{b.sample && <p className="msg bad">Tài khoản mẫu để chạy thử, không chuyển tiền thật.</p>}
            <dl><dt>Ngân hàng</dt><dd>{b.name}</dd><dt>Số tài khoản</dt><dd><b>{b.account}</b></dd><dt>Chủ tài khoản</dt><dd>{b.owner}</dd><dt>Số tiền</dt><dd><b>{vnd(o.total)}</b></dd><dt>Nội dung</dt><dd><b>{o.code}</b></dd></dl>
            <ActionForm action={claimTransfer} className="" hidden={hidden} submit="Tôi đã chuyển khoản" confirm="Bạn đã chuyển đúng số tiền và nội dung?" /></>)
            : demoPay() && <Link className="btn" href={`/thanh-toan-thu/${o.token}`}>Thanh toán lại</Link>}
          <div className="acts"><ActionForm action={switchToCod} className="" hidden={hidden} submit="Đổi sang trả tiền khi nhận hàng" submitClass="link" /></div>
        </section>
      )}
      <section className="panel"><h2>Chi tiết đơn</h2><OrderView o={o} />
        {!o.paid_at && ["pending_payment", "pending_confirm"].includes(o.status) && <ActionForm action={cancelMine} className="" hidden={hidden} submit="Hủy đơn" submitClass="link" confirm="Hủy đơn hàng này?" />}
      </section>
      <p className="mut">{mailReady() ? `Thông tin đơn được gửi tới ${o.email}. ` : ""}Lưu lại địa chỉ trang này để xem lại đơn. Ai có liên kết đều xem được, nên đừng chia sẻ.</p>
      <Link className="btn ghost" href="/san-pham">Tiếp tục mua sắm</Link>
    </div>
  );
}
