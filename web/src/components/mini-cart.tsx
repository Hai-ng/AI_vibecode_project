"use client";
import { Check, X } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, m, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { id: number; name: string; label: string; qty: number; svg: string; image: string | null };
/** Hiện vài giây khi số lượng trong giỏ tăng; không chiếm con trỏ hay khóa trang */
export function MiniCart({ count, total, lines }: { count: number; total: string; lines: Item[] }) {
  const path = usePathname(), [seen, setSeen] = useState({ count, lines }), [last, setLast] = useState<Item>(), [open, set] = useState(false), [held, hold] = useState(false);
  if (seen.count !== count) {
    // Món vừa thêm là dòng mới hoặc dòng cũ vừa tăng số lượng
    const hit = lines.find((l) => l.qty > (seen.lines.find((x) => x.id === l.id)?.qty ?? 0));
    setSeen({ count, lines });
    setLast(hit);
    set(count > seen.count);
  }
  const show = open && !!last && path.startsWith("/san-pham/");
  useEffect(() => {
    if (!show || held) return;
    const t = setTimeout(() => set(false), 6000);
    return () => clearTimeout(t);
  }, [show, held, count]);
  return (
    <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user"><AnimatePresence>
      {show && (
        <m.aside className="mini" aria-label="Giỏ hàng vừa cập nhật" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }}
          onMouseEnter={() => hold(true)} onMouseLeave={() => hold(false)} onFocus={() => hold(true)} onBlur={() => hold(false)}>
          <p className="ok"><Check size={18} aria-hidden="true" /> Giỏ hàng có {count} sản phẩm</p>
          <button className="close" aria-label="Đóng" onClick={() => { set(false); hold(false); }}><X size={20} /></button>
          <div className="row">{last.image
            // eslint-disable-next-line @next/next/no-img-element -- ảnh người dùng tải lên, phục vụ từ /anh
            ? <img src={`/anh/${last.image}`} alt="" />
            : <span dangerouslySetInnerHTML={{ __html: last.svg }} />}<div><b>{last.name}</b><small>{last.label}</small></div></div>
          <p className="sub"><span>Tạm tính</span><b>{total}</b></p>
          <Link className="btn" href="/gio-hang" onClick={() => set(false)}>Xem giỏ hàng</Link>
        </m.aside>
      )}
    </AnimatePresence></MotionConfig></LazyMotion>
  );
}
