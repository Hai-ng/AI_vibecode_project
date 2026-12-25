import type { Metadata } from "next";
import { NewsGrid } from "@/components/news-grid";
import { NEWS } from "@/lib/content";

export const metadata: Metadata = { title: "Tin tức và kiến thức", description: "Kinh nghiệm chọn vợt, chọn giày và đan cước cho người chơi cầu lông." };
export default function News() {
  return <div className="wrap page"><h1>Tin tức và kiến thức</h1><p>Kinh nghiệm chọn vợt, chọn giày và đan cước.</p><NewsGrid items={NEWS} /></div>;
}
