import type { Metadata } from "next";
import Link from "next/link";
import { one, type SP } from "@/components/ui";
import { STORES } from "@/lib/content";

export const metadata: Metadata = { title: "Hệ thống cửa hàng" };
export default async function Stores({ searchParams }: { searchParams: SP }) {
  const { tp } = await searchParams;
  const cities = [...new Set(STORES.map((s) => s.city))], city = cities.find((c) => c === one(tp));
  return (
    <div className="wrap page"><h1>Hệ thống cửa hàng</h1><p>Mở cửa 8:30 đến 21:30 hằng ngày. Bạn có thể cầm thử vợt, đi thử giày và căng vợt tại cửa hàng.</p>
      <div className="pills"><Link href="/cua-hang" aria-current={!city ? "true" : undefined}>Tất cả</Link>{cities.map((c) => <Link key={c} href={`/cua-hang?tp=${encodeURIComponent(c)}`} aria-current={c === city ? "true" : undefined}>{c}</Link>)}</div>
      <div className="grid">{STORES.filter((s) => !city || s.city === city).map((s) => <section className="panel" key={s.name}><h2>{s.name}</h2><p>{s.address}, {s.city}</p><a className="link" href={`tel:${s.phone.replace(/ /g, "")}`}>{s.phone}</a></section>)}</div>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/tu-van">Đặt lịch căng vợt</Link></p>
    </div>
  );
}
