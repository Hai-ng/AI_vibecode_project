import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props["params"]) => { const { slug } = await p; return NEWS.find((n) => n.slug === slug); };
export const generateMetadata = async ({ params }: Props) => { const n = await find(params); return { title: n?.title, description: n?.lead }; };
export default async function Article({ params }: Props) {
  const n = await find(params);
  if (!n) notFound();
  return <article className="wrap page narrow"><p className="crumb"><Link href="/tin-tuc">Tin tức</Link> / {n.tag}</p><h1>{n.title}</h1><p><b>{n.lead}</b></p><div dangerouslySetInnerHTML={{ __html: n.body }} /></article>;
}
