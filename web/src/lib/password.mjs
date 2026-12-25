// Dùng chung cho ứng dụng và các script trong thư mục scripts/
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
const N = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

/** @param {string} pw */
export const hashPassword = (pw) => {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${scryptSync(pw, salt, 32, N).toString("hex")}`;
};
/** @param {string} pw @param {string} stored */
export const verifyPassword = (pw, stored) => {
  const [salt, hash] = stored.split(":");
  return timingSafeEqual(scryptSync(pw, Buffer.from(salt, "hex"), 32, N), Buffer.from(hash, "hex"));
};
