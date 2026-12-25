import type { Metadata } from "next";
import Link from "next/link";
import { COURT } from "@/lib/art";

export const metadata: Metadata = { title: "Giới thiệu" };
export default function About() {
  return (
    <>
      <section className="about"><div className="wrap">
        <div><h1>Cửa hàng của người chơi cầu lông</h1><p>Fox Shop được lập ra bởi những người ra sân mỗi tuần. Chúng tôi hiểu một cây vợt hợp tay, một đôi giày bám sân và mức cước đúng lực quan trọng thế nào với từng trận đấu.</p><p>Đến cửa hàng, bạn được cầm thử vợt, đi thử giày và nghe tư vấn theo trình độ, lối chơi và ngân sách của mình.</p></div>
        <div className="court" aria-hidden="true" dangerouslySetInnerHTML={{ __html: COURT }} />
      </div></section>
      <div className="wrap page"><h2>Chúng tôi giúp bạn</h2><div className="guide">
        <div><h3>Chọn đúng đồ</h3><p>Tư vấn theo trình độ, lối chơi và ngân sách.</p><Link className="link" href="/tu-van">Nhận tư vấn</Link></div>
        <div><h3>Đan cước theo yêu cầu</h3><p>Chọn loại cước, mức căng khi mua vợt, hoặc đặt lịch mang vợt tới.</p><Link className="link" href="/danh-muc/vot">Xem vợt</Link></div>
        <div><h3>Thử trước khi mua</h3><p>Ghé cửa hàng gần bạn để cầm thử vợt và đi thử giày.</p><Link className="link" href="/cua-hang">Tìm cửa hàng</Link></div>
      </div></div>
    </>
  );
}
