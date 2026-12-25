// Lệnh build trên Vercel. Có Turso: tạo bảng, nạp dữ liệu mẫu nếu còn trống. Không có: tạo file mẫu cho bản tạm.
import { execSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import Database from "libsql";

const seed = () => {
  if (!process.env.ADMIN_PASSWORD) throw new Error("Thiếu ADMIN_PASSWORD: mật khẩu quản trị lần đầu.");
  rmSync("db/demo", { recursive: true, force: true });
  execSync("node scripts/seed.mjs", { stdio: "inherit", env: { ...process.env, DATA_DIR: "db/demo" } });
};
const lit = (v) => v === null ? "NULL" : typeof v === "string" ? `'${v.replaceAll("'", "''")}'` : v instanceof Uint8Array ? `x'${Buffer.from(v).toString("hex")}'` : String(v);

if (process.env.TURSO_DATABASE_URL) {
  const d = new Database(process.env.TURSO_DATABASE_URL, { authToken: process.env.TURSO_AUTH_TOKEN });
  d.exec(readFileSync("db/schema.sql", "utf8"));
  if (d.prepare("SELECT 1 FROM products").get()) console.log("Turso đã có dữ liệu, giữ nguyên.");
  else {
    seed();
    // Gửi một lượt: Turso giới hạn thời gian của giao dịch gồm nhiều lần gọi
    const s = new DatabaseSync("db/demo/shop.db"), tables = s.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all();
    const sql = tables.flatMap(({ name }) => s.prepare(`SELECT * FROM "${name}"`).all().map((r) => `INSERT INTO "${name}"(${Object.keys(r).join(",")}) VALUES(${Object.values(r).map(lit).join(",")});`));
    d.exec(`PRAGMA defer_foreign_keys=ON; BEGIN; PRAGMA defer_foreign_keys=ON; ${sql.join("\n")} COMMIT;`);
    console.log(`Đã nạp ${sql.length} dòng dữ liệu mẫu vào Turso.`);
  }
  d.close();
} else seed();
execSync("next build", { stdio: "inherit" });
