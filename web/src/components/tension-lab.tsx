"use client";
import Link from "next/link";
import { useState } from "react";
import { kg } from "@/lib/format";

const LEVELS = [
  { to: 10, title: "Trợ lực nhiều", text: "Mặt lưới lún sâu, cầu nảy đi dễ hơn. Hợp với người mới hoặc lực tay còn nhẹ." },
  { to: 11.5, title: "Cân bằng", text: "Vừa đủ trợ lực, vừa dễ điều cầu. Mức nhiều người chơi thường xuyên hay chọn." },
  { to: 13, title: "Thiên về kiểm soát", text: "Mặt lưới cứng, cảm giác cầu rõ nhưng phải tự tạo lực. Hợp với người đã có kỹ thuật tốt." },
];
/** Minh họa định tính mức căng cước, không phải số đo */
export function TensionLab() {
  const [n, set] = useState(10.5), l = LEVELS.find((x) => n <= x.to)!, dip = 78 - (n - 9) * 15;
  const line = (y: number, d: number) => `M40 ${y}Q200 ${y + d * 2} 360 ${y}`;
  return (
    <section className="lab reveal"><div className="wrap">
      <div>
        <h2>Căng bao nhiêu kg thì hợp?</h2>
        <label htmlFor="muc-cang">Kéo để thử mức căng <output htmlFor="muc-cang">{kg(n)}</output></label>
        <input id="muc-cang" type="range" min={9} max={13} step={0.5} value={n} onChange={(e) => set(Number(e.target.value))} aria-valuetext={`${kg(n)}, ${l.title}`} />
        <div className="ends" aria-hidden="true"><span>Trợ lực</span><span>Kiểm soát</span></div>
        <div className="say" aria-live="polite"><h3>{l.title}</h3><p>{l.text}</p></div>
        <div className="acts"><Link className="btn" href="/danh-muc/vot">Chọn vợt và đan cước</Link><Link className="btn ghost" href="/tu-van">Đặt lịch căng vợt</Link></div>
      </div>
      <figure><svg viewBox="0 0 400 250" aria-hidden="true">
        <path d={line(120, dip)} className="net" /><path d={line(120, dip * 0.72)} className="net thin" /><path d={line(120, dip * 0.45)} className="net thin" />
        <circle cx="40" cy="120" r="13" /><circle cx="360" cy="120" r="13" />
        <g className="birdie" style={{ transform: `translateY(${dip}px)` }}><path d="M184 100L166 30H234L216 100Z" fill="#fff" stroke="#8791a5" strokeWidth="2" /><path d="M192 100L186 30M200 100V30M208 100L214 30M176 66H224" stroke="#8791a5" strokeWidth="2" fill="none" /><path d="M182 100H218V104A18 16 0 0 1 182 104Z" fill="#f26a1b" /></g>
      </svg><figcaption>Hình minh họa độ lún của mặt cước. Đừng căng quá mức hãng khuyến nghị cho từng cây vợt.</figcaption></figure>
    </div></section>
  );
}
