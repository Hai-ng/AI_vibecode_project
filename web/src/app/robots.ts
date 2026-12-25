import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";

export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: ["/quan-tri", "/tai-khoan", "/don/", "/thanh-toan", "/gio-hang"] }, sitemap: `${siteUrl()}/sitemap.xml` };
}
