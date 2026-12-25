import "server-only";
import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { dataDir } from "./db";
import { Fail } from "./input";

export const uploadDir = () => path.join(dataDir(), "uploads");
/** Nhận diện theo nội dung file, không tin tên file hay kiểu do trình duyệt gửi */
export const saveImage = async (f: FormDataEntryValue | null) => {
  if (!(f instanceof File) || !f.size) return null;
  if (f.size > 5 * 1024 * 1024) throw new Fail("Ảnh tối đa 5 MB.");
  const b = Buffer.from(await f.arrayBuffer());
  const ext = b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? "jpg" : b.subarray(1, 4).toString() === "PNG" ? "png" : b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" ? "webp" : null;
  if (!ext) throw new Fail("Chỉ nhận ảnh JPG, PNG hoặc WebP.");
  mkdirSync(uploadDir(), { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  writeFileSync(path.join(uploadDir(), name), b);
  return name;
};
