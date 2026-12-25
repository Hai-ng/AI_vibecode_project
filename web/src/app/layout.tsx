import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Archivo, Be_Vietnam_Pro } from "next/font/google";
import { demo, siteUrl } from "@/lib/config";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/sections.css";
import "@/styles/products.css";
import "@/styles/app.css";
import "@/styles/responsive.css";

const head = Archivo({ axes: ["wdth"], subsets: ["latin", "vietnamese"], variable: "--head" });
const body = Be_Vietnam_Pro({ weight: ["400", "500", "600"], subsets: ["latin", "vietnamese"], variable: "--body" });

export const metadata: Metadata = {
  ...(demo() && { robots: { index: false } }),
  metadataBase: new URL(siteUrl()),
  title: { default: "Fox Shop: vợt, giày, phụ kiện cầu lông", template: "%s | Fox Shop" },
  description: "Vợt, giày, balo và phụ kiện cầu lông. Đan cước theo yêu cầu, tư vấn theo trình độ và lối chơi.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = (await cookies()).get("sc_theme")?.value === "dark" ? "dark" : "light";
  return (
    <html lang="vi" data-theme={theme} data-scroll-behavior="smooth" className={`${head.variable} ${body.variable}`}>
      {/* Tiện ích trình duyệt như Grammarly chèn thuộc tính vào body trước khi React chạy */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
