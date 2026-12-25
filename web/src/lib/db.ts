import "server-only";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { demo } from "./config";

// Bản xem thử chạy nơi không có ổ đĩa cố định: dùng thư mục tạm, dữ liệu mất khi máy chủ khởi động lại
export const dataDir = () => demo() ? path.join(tmpdir(), "foxshop") : path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DATA_DIR || "data");

const store = globalThis as unknown as { scDb?: DatabaseSync };
export const db = () => {
  if (!store.scDb) {
    mkdirSync(dataDir(), { recursive: true });
    const file = path.join(dataDir(), "shop.db"), sample = path.join(process.cwd(), "db", "demo", "shop.db");
    if (demo() && !existsSync(file)) copyFileSync(sample, file);
    const d = new DatabaseSync(file);
    d.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
    d.exec(readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));
    store.scDb = d;
  }
  return store.scDb;
};

type P = SQLInputValue[];
// Sao chép thành object thường để truyền được sang Client Component
export const all = <T>(sql: string, ...p: P) => db().prepare(sql).all(...p).map((r) => ({ ...r })) as T[];
export const get = <T>(sql: string, ...p: P) => {
  const r = db().prepare(sql).get(...p);
  return r ? ({ ...r } as T) : undefined;
};
export const run = (sql: string, ...p: P) => db().prepare(sql).run(...p);

/** Giao dịch ghi. fn phải đồng bộ; ném lỗi thì hoàn tác toàn bộ. */
export const tx = <T>(fn: () => T): T => {
  db().exec("BEGIN IMMEDIATE");
  try {
    const r = fn();
    db().exec("COMMIT");
    return r;
  } catch (e) {
    db().exec("ROLLBACK");
    throw e;
  }
};
