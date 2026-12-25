import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { get, run } from "./db";

export type User = { id: number; email: string; name: string; phone: string; role: "customer" | "staff" | "admin" };
const COOKIE = "sc_session", LIFE = 30 * 864e5;

export const newToken = () => randomBytes(32).toString("hex");
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
export const cookieOptions = { httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "1" } as const;

export const currentUser = cache(async (): Promise<User | null> => {
  const t = (await cookies()).get(COOKIE)?.value;
  if (!t) return null;
  return get<User>("SELECT u.id,u.email,u.name,u.phone,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?", hashToken(t), Date.now()) ?? null;
});
export const startSession = async (userId: number) => {
  const t = newToken();
  run("DELETE FROM sessions WHERE expires_at<?", Date.now());
  run("INSERT INTO sessions VALUES(?,?,?)", hashToken(t), userId, Date.now() + LIFE);
  (await cookies()).set(COOKIE, t, { ...cookieOptions, maxAge: LIFE / 1000 });
};
export const endSession = async () => {
  const jar = await cookies(), t = jar.get(COOKIE)?.value;
  if (t) run("DELETE FROM sessions WHERE token_hash=?", hashToken(t));
  jar.delete(COOKIE);
};

/** Chỉ nhận đường dẫn nội bộ, tránh chuyển hướng ra trang khác */
export const safePath = (p: unknown, or = "/") => (typeof p === "string" && /^\/(?![/\\])[^\\\s]*$/.test(p) ? p : or);

// Gọi ở đầu MỌI trang và MỌI server action cần quyền; layout không đủ để bảo vệ
export const requireUser = async (back = "/tai-khoan") => (await currentUser()) ?? redirect(`/dang-nhap?tiep=${encodeURIComponent(back)}`);
export const requireStaff = async () => {
  const u = await requireUser("/quan-tri");
  return u.role === "customer" ? notFound() : u;
};
export const requireAdmin = async () => {
  const u = await requireUser("/quan-tri");
  return u.role === "admin" ? u : notFound();
};
