import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { demoPayment } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { demoPay } from "@/lib/config";
import { PAY } from "@/lib/content";
import { vnd } from "@/lib/format";
import { orderByToken } from "@/lib/orders";

export const metadata: Metadata = { title: "Thanh toán thử", robots: { index: false }, referrer: "no-referrer" };
export default async function DemoPay({ params }: { params: Promise<{ token: string }> }) {
  const o = orderByToken((await params).token);
  if (!o || !demoPay()) notFound();
  if (o.status !== "pending_payment" || o.pay_method === "transfer") redirect(`/don/${o.token}`);
  return (
    <div className="wrap page narrow"><section className="panel"><h1>Thanh toán thử</h1>
      <p className="msg bad">Đây là trang giả lập, chưa kết nối {PAY[o.pay_method]} và không trừ tiền thật.</p>
      <dl><dt>Mã đơn</dt><dd>{o.code}</dd><dt className="tot">Số tiền</dt><dd className="tot">{vnd(o.total)}</dd></dl>
      <ActionForm action={demoPayment} className="line" hidden={{ token: o.token }}><button className="btn" name="result" value="ok">Giả lập thành công</button><button className="btn ghost" name="result" value="fail">Giả lập thất bại</button></ActionForm>
    </section></div>
  );
}
