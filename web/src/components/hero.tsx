"use client";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, m, LazyMotion, domAnimation, MotionConfig } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { RacketView } from "./racket-view";

export type HeroItem = { id: number; name: string; to: string; price: string; spec: string; a: string; b: string; svg: string };
export function Hero({ items, court }: { items: HeroItem[]; court: React.ReactNode }) {
  const [cur, go] = useState(0), r = items[cur];
  return (
    <section className="hero" aria-label="Vợt nổi bật">
      {court}
      <div className="wrap">
        <div className="txt">
          <h1>Đúng vợt, đúng mức căng, vào sân thôi</h1>
          <p>Chọn vợt theo lối chơi và đan cước từ 9 đến 13 kg ngay khi mua. Chưa chắc nên chọn gì thì nhờ cửa hàng tư vấn.</p>
          <div className="acts"><Link className="btn" href="/danh-muc/vot">Xem vợt <ArrowRight size={18} aria-hidden="true" /></Link><Link className="btn line-light" href="/tu-van">Nhờ tư vấn</Link></div>
        </div>
        {r && <RacketView svg={r.svg} a={r.a} b={r.b} label={`Hình dựng 3D minh họa ${r.name}`} hint="Kéo để xoay" />}
        {r && (
          <div className="pick">
            <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user"><AnimatePresence mode="wait" initial={false}>
              <m.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }}>
                <Link href={r.to}><b>{r.name}</b><span>{r.spec}</span><strong>{r.price}</strong></Link>
              </m.div>
            </AnimatePresence></MotionConfig></LazyMotion>
            <div className="swatches" role="group" aria-label="Chọn vợt để xem">{items.map((x, i) => <button key={x.id} aria-pressed={i === cur} aria-label={x.name} title={x.name} onClick={() => go(i)} style={{ "--a": x.a, "--b": x.b } as React.CSSProperties} />)}</div>
          </div>
        )}
      </div>
    </section>
  );
}
