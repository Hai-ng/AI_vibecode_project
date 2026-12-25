import "server-only";
import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { onTurso } from "./config";
import { dataDir, get, run } from "./db";
import { Fail } from "./input";

const uploadDir = () => path.join(dataDir(), "uploads");
export const readImage = async (name: string): Promise<Uint8Array | null> =>
  onTurso() ? get<{ data: Uint8Array }>("SELECT data FROM images WHERE name=?", name)?.data ?? null : readFile(path.join(uploadDir(), name)).catch(() => null);
/** Nhận diện theo nội dung file, không tin tên file hay kiểu do trình duyệt gửi */
export const saveImage = async (f: FormDataEntryValue | null) => {
  if (!(f instanceof File) || !f.size) return null;
  const max = onTurso() ? 4 : 5; // Vercel chỉ nhận yêu cầu dưới 4,5 MB
  if (f.size > max * 1024 * 1024) throw new Fail(`Ảnh tối đa ${max} MB.`);
  const b = Buffer.from(await f.arrayBuffer());
  const ext = b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? "jpg" : b.subarray(1, 4).toString() === "PNG" ? "png" : b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" ? "webp" : null;
  if (!ext) throw new Fail("Chỉ nhận ảnh JPG, PNG hoặc WebP.");
  const name = `${randomUUID()}.${ext}`;
  if (onTurso()) {
    run("INSERT INTO images(name,data) VALUES(?,?)", name, b);
    return name;
  }
  mkdirSync(uploadDir(), { recursive: true });
  writeFileSync(path.join(uploadDir(), name), b);
  return name;
};
