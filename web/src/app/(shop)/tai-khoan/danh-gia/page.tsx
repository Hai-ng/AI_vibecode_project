import type { Metadata } from "next";
import { sendReview } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Select, Stars } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { all } from "@/lib/db";
import { day } from "@/lib/format";

export const metadata: Metadata = { title: "Đánh giá sản phẩm" };
export default async function Reviews() {
  const u = await requireUser("/tai-khoan/danh-gia");
  const list = all<{ id: number; name: string; variant: string; rating: number | null; body: string; at: number }>("SELECT i.id,i.name,i.variant,r.rating,r.body,r.created_at at FROM order_items i JOIN orders o ON o.id=i.order_id LEFT JOIN reviews r ON r.order_item_id=i.id WHERE o.user_id=? AND o.status='completed' ORDER BY r.id IS NOT NULL,i.id DESC", u.id);
  return (
    <div className="stack"><h1>Đánh giá</h1>{!list.length && <p>Khi đơn hàng hoàn thành, bạn có thể đánh giá sản phẩm ở đây.</p>}
      {list.map((i) => <section className="panel" key={i.id}><h3>{i.name}</h3><p className="mut">{i.variant}</p>
        {i.rating ? <><Stars n={i.rating} /><p>{i.body}</p><small>{day(i.at)}</small></> : <ActionForm action={sendReview} className="form one" hidden={{ item: i.id }} submit="Gửi đánh giá"><Select label="Số sao" name="rating" options={[["5", "5 sao, rất tốt"], ["4", "4 sao, tốt"], ["3", "3 sao, bình thường"], ["2", "2 sao, chưa tốt"], ["1", "1 sao, rất tệ"]]} /><label>Nhận xét<textarea name="body" rows={3} maxLength={1000} required /></label></ActionForm>}</section>)}
    </div>
  );
}
