import Link from "next/link";
import { Art } from "@/components/ui";
import type { NEWS } from "@/lib/content";

export const NewsGrid = ({ items }: { items: typeof NEWS }) => <div className="news">{items.map((n) => <Link key={n.slug} href={`/tin-tuc/${n.slug}`}><span className="im" style={{ "--t": n.bg } as React.CSSProperties}><Art art={n.art} a={n.a} b={n.b} /></span><small>{n.tag}</small><h3>{n.title}</h3><p>{n.lead}</p></Link>)}</div>;
