"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const two = (n: number) => String(n).padStart(2, "0");
/** Dưới 1 giờ hiện phút:giây, lâu hơn thì thêm giờ và ngày */
const clock = (s: number) => `${s >= 86400 ? `${Math.floor(s / 86400)} ngày ` : ""}${s >= 3600 ? `${two(Math.floor(s / 3600) % 24)}:` : ""}${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
export function Countdown({ until }: { until: number }) {
  const [left, set] = useState<number | null>(null), router = useRouter();
  useEffect(() => {
    const tick = () => {
      const s = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      set(s);
      if (!s) { clearInterval(t); setTimeout(() => router.refresh(), 1000); }
    };
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [until, router]);
  return <b className="big" role="timer">{left === null ? "--:--" : clock(left)}</b>;
}
