import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { NEWS, POLICIES } from "@/lib/content";
import { all } from "@/lib/db";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/san-pham", "/tin-tuc", "/cua-hang", "/gioi-thieu", "/lien-he", "/tu-van", ...all<{ id: string }>("SELECT id FROM categories").map((c) => `/danh-muc/${c.id}`), ...all<{ slug: string }>("SELECT slug FROM products WHERE active=1").map((p) => `/san-pham/${p.slug}`), ...NEWS.map((n) => `/tin-tuc/${n.slug}`), ...POLICIES.map((p) => `/chinh-sach/${p.slug}`)];
  return paths.map((p) => ({ url: siteUrl() + p }));
}
