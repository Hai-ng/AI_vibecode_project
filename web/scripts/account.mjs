// npm run tai-khoan -- <email> <customer|staff|admin>
// Tạo tài khoản, hoặc đổi vai trò và đặt lại mật khẩu của tài khoản đã có.
import { randomBytes } from "node:crypto";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import Database from "libsql";
import { hashPassword } from "../src/lib/password.mjs";

const [email, role] = process.argv.slice(2);
if (!email?.includes("@") || !["customer", "staff", "admin"].includes(role)) {
  console.error("Cách dùng: npm run tai-khoan -- email@cua-ban.vn <customer|staff|admin>");
  process.exit(1);
}
const url = process.env.TURSO_DATABASE_URL;
const d = url ? new Database(url, { authToken: process.env.TURSO_AUTH_TOKEN }) : new DatabaseSync(path.join(path.resolve(process.env.DATA_DIR || "data"), "shop.db"));
if (!url) d.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
const pw = randomBytes(9).toString("base64url"), e = email.toLowerCase();
d.prepare("INSERT INTO users(email,name,password_hash,role,created_at) VALUES(?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash, role=excluded.role").run(e, e.split("@")[0], hashPassword(pw), role, Date.now());
d.prepare("DELETE FROM sessions WHERE user_id=(SELECT id FROM users WHERE email=?)").run(e);
console.log(`Email: ${e}\nVai trò: ${role}\nMật khẩu mới: ${pw}`);
