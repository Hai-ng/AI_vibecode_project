// Tạo cơ sở dữ liệu và dữ liệu mẫu. Chạy lại nhiều lần không ghi đè dữ liệu đã có.
import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "../src/lib/password.mjs";
import { plain, slugify } from "../src/lib/text.mjs";

const dir = path.resolve(process.env.DATA_DIR || "data");
mkdirSync(dir, { recursive: true });
const d = new DatabaseSync(path.join(dir, "shop.db"));
d.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
d.exec(readFileSync("db/schema.sql", "utf8"));
const run = (sql, ...p) => Number(d.prepare(sql).run(...p).lastInsertRowid);
const now = Date.now(), DAY = 864e5;

d.exec("BEGIN IMMEDIATE");
if (!d.prepare("SELECT 1 FROM products").get()) {
  const shelves = JSON.parse(readFileSync("db/seed-products.json", "utf8"));
  let n = 0;
  shelves.forEach((s, si) => {
    run("INSERT INTO categories VALUES(?,?,?,?)", s.id, s.name, s.art, si);
    s.items.forEach(([name, brand, price, old, hot, a, b, desc, art = s.art]) => {
      n++;
      const racket = s.id === "vot";
      const balance = racket ? (/nặng đầu|thiên công|tấn công/i.test(desc) ? "Nặng đầu" : /nhẹ đầu|phòng thủ|phản tạt/i.test(desc) ? "Nhẹ đầu" : "Cân bằng") : null;
      const stiff = racket ? (/cứng/i.test(desc) ? "Cứng" : /dẻo/i.test(desc) ? "Dẻo" : "Trung bình") : null;
      const id = run("INSERT INTO products(slug,name,search,brand,category_id,price,old_price,description,hot,art,color_a,color_b,balance,stiffness,tension,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        slugify(name), name, plain(`${name} ${brand} ${s.name}`), brand, s.id, price, old, desc, hot, art, a, b, balance, stiff, racket ? (stiff === "Cứng" ? 11.5 : 10.5) : null, now - n * DAY);
      const vs = racket ? [["4U", "G5", "", 8], ["4U", "G6", "", 2], ["3U", "G5", "", n % 3 ? 5 : 0]]
        : art === "shoe" ? [39, 40, 41, 42, 43].map((x, i) => ["", "", String(x), i ? 6 : n % 2 ? 2 : 0])
        : art === "shirt" ? ["M", "L", "XL"].map((x) => ["", "", x, 10]) : [["", "", "", 25]];
      vs.forEach(([w, g, size, stock], i) => {
        const v = run("INSERT INTO variants(product_id,sku,weight,grip,size,stock) VALUES(?,?,?,?,?,?)", id, `SP${String(id).padStart(3, "0")}-${i + 1}`, w, g, size, stock);
        if (stock) run("INSERT INTO stock_moves(variant_id,qty,reason,created_at) VALUES(?,?,?,?)", v, stock, "Tồn đầu kỳ (dữ liệu mẫu)", now);
      });
    });
  });
  run("INSERT INTO strings(name,price) VALUES('Yonex BG65',150000)");
  run("INSERT INTO strings(name,price) VALUES('Yonex Exbolt 63',250000)");
  const v = "INSERT INTO vouchers(code,kind,value,max_discount,min_order,usage_limit,starts_at,ends_at) VALUES(?,?,?,?,?,?,?,?)";
  run(v, "SANCAU100", "amount", 100000, 0, 1000000, 100, now, now + 90 * DAY);
  run(v, "GIAM5", "percent", 5, 150000, 0, 0, now, now + 90 * DAY);
  console.log(`Đã tạo ${n} sản phẩm mẫu, 2 loại cước, 2 mã giảm giá (SANCAU100, GIAM5).`);
} else console.log("Đã có sản phẩm, giữ nguyên dữ liệu.");

if (!d.prepare("SELECT 1 FROM users WHERE role='admin'").get()) {
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase(), pw = process.env.ADMIN_PASSWORD || randomBytes(9).toString("base64url");
  run("INSERT INTO users(email,name,password_hash,role,created_at) VALUES(?,?,?,'admin',?)", email, "Quản trị viên", hashPassword(pw), now);
  console.log(`\nTài khoản quản trị:\n  Email:    ${email}\n  Mật khẩu: ${process.env.ADMIN_PASSWORD ? "(lấy từ ADMIN_PASSWORD)" : pw}\nMật khẩu chỉ hiện một lần. Quên thì chạy: npm run tai-khoan -- ${email} admin`);
}
d.exec("COMMIT");
d.exec("PRAGMA wal_checkpoint(TRUNCATE)");
d.close();
