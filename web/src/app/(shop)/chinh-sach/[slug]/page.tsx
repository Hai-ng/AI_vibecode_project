import { notFound } from "next/navigation";
import { POLICIES } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props["params"]) => { const { slug } = await p; return POLICIES.find((n) => n.slug === slug); };
export const generateMetadata = async ({ params }: Props) => ({ title: (await find(params))?.title });
export default async function Policy({ params }: Props) {
  const n = await find(params);
  if (!n) notFound();
  return <article className="wrap page narrow"><h1>{n.title}</h1><div dangerouslySetInnerHTML={{ __html: n.body }} /></article>;
}
