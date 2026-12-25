import { readFile } from "node:fs/promises";
import path from "node:path";
import { uploadDir } from "@/lib/upload";

const TYPE = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const m = /^[0-9a-f-]{36}\.(jpg|png|webp)$/.exec((await params).name);
  const data = m && (await readFile(path.join(uploadDir(), m[0])).catch(() => null));
  if (!data) return new Response("Không tìm thấy", { status: 404 });
  return new Response(new Uint8Array(data), { headers: { "Content-Type": TYPE[m[1] as keyof typeof TYPE], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
}
