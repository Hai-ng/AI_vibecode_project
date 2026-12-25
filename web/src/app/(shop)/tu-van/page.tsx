import type { Metadata } from "next";
import { sendBooking, sendConsult } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { Field, Select, TENSIONS } from "@/components/ui";
import { currentUser } from "@/lib/auth";
import { HOURS, LEVELS, STORES, STYLES } from "@/lib/content";
import { isoDay, now, vnd } from "@/lib/format";
import { strings } from "@/lib/shop";

export const metadata: Metadata = { title: "Tư vấn và đặt lịch căng vợt" };
export default async function Help() {
  const u = await currentUser(), t = now(), who = <><Field label="Họ và tên" name="name" defaultValue={u?.name} autoComplete="name" required /><Field label="Số điện thoại" name="phone" type="tel" defaultValue={u?.phone} autoComplete="tel" required /></>;
  return (
    <div className="wrap page"><h1>Tư vấn và đặt lịch căng vợt</h1>
      <div className="detail">
        <section className="panel"><h2>Tư vấn chọn đồ</h2>
          <ActionForm action={sendConsult} reset submit="Gửi yêu cầu">
            <Select full label="Bạn cần tư vấn gì?" name="topic" options={["Chọn vợt", "Chọn giày", "Đan cước, sửa vợt", "Mua sỉ"]} />
            <Select label="Trình độ" name="level" options={[["", "Không chọn"], ...LEVELS]} /><Select label="Lối chơi" name="style" options={[["", "Không chọn"], ...STYLES]} />
            <Select full label="Ngân sách" name="budget" options={[["", "Không chọn"], "Dưới 1 triệu", "1 đến 3 triệu", "Trên 3 triệu"]} />
            {who}<Field full label="Ghi chú (không bắt buộc)" name="note" />
          </ActionForm></section>
        <section className="panel"><h2>Đặt lịch căng vợt</h2>
          <ActionForm action={sendBooking} reset submit="Đặt lịch">
            <Select full label="Cửa hàng" name="store" options={STORES.map((s) => [s.name, `${s.name}, ${s.address}`] as const)} />
            <Field label="Ngày" name="date" type="date" min={isoDay(t)} max={isoDay(t + 59 * 864e5)} required /><Select label="Giờ mang vợt tới" name="hour" options={HOURS} />
            <Select label="Loại cước" name="string" options={strings().map((s) => [String(s.id), `${s.name} (${vnd(s.price)})`] as const)} /><Select label="Mức căng" name="tension" options={TENSIONS} defaultValue="10.5" />
            {who}
          </ActionForm></section>
      </div>
    </div>
  );
}
