import type { Metadata } from "next";
import Link from "next/link";
import { sendConsult } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { Field, Select } from "@/components/ui";
import { HOTLINES } from "@/lib/content";

export const metadata: Metadata = { title: "Liên hệ" };
export default function Contact() {
  return (
    <div className="wrap page"><h1>Liên hệ</h1><div className="detail">
      <section className="panel"><h2>Gọi hoặc ghé cửa hàng</h2><table className="spec"><tbody>{HOTLINES.map(([t, n]) => <tr key={n}><th scope="row">{t}</th><td><a className="link" href={`tel:${n.replace(/ /g, "")}`}>{n}</a></td></tr>)}<tr><th scope="row">Email</th><td>hello@example.com</td></tr><tr><th scope="row">Giờ mở cửa</th><td>8:30 đến 21:30 hằng ngày</td></tr></tbody></table><Link className="link" href="/cua-hang">Xem địa chỉ cửa hàng</Link></section>
      <section className="panel"><h2>Để lại lời nhắn</h2><ActionForm action={sendConsult} reset submit="Gửi">
        <Select full label="Bạn cần hỗ trợ gì?" name="topic" options={["Hỏi về sản phẩm", "Đơn hàng, đổi trả", "Bảo hành", "Mua sỉ", "Khác"]} /><Field label="Họ và tên" name="name" autoComplete="name" required /><Field label="Số điện thoại" name="phone" type="tel" autoComplete="tel" required /><Field full label="Nội dung" name="note" maxLength={500} required />
      </ActionForm></section>
    </div></div>
  );
}
