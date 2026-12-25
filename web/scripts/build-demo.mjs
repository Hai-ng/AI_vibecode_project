// Tạo dữ liệu mẫu cho bản xem thử rồi build. Chỉ dùng trên Vercel.
import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

if (!process.env.ADMIN_PASSWORD) throw new Error("Thiếu ADMIN_PASSWORD: mật khẩu quản trị của bản xem thử.");
rmSync("db/demo", { recursive: true, force: true });
execSync("node scripts/seed.mjs", { stdio: "inherit", env: { ...process.env, DATA_DIR: "db/demo" } });
execSync("next build", { stdio: "inherit" });
