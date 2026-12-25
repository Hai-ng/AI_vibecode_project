import "server-only";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import Libsql from "libsql";
import { onTurso, tempData } from "./config";

// Bản tạm chạy nơi không có ổ đĩa cố định: dùng thư mục tạm, dữ liệu mất khi máy chủ khởi động lại
export const dataDir = () => tempData() ? path.join(tmpdir(), "foxshop") : path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DATA_DIR || "data");

const store = globalThis as unknown as { scDb?: DatabaseSync; scTx?: boolean; scUsed?: number };
// libsql có cùng cách gọi đồng bộ như node:sqlite. Cấu trúc bảng trên Turso do scripts/build-vercel.mjs tạo lúc build.
const openTurso = () => new Libsql(process.env.TURSO_DATABASE_URL!, { authToken: process.env.TURSO_AUTH_TOKEN } as never) as unknown as DatabaseSync;
const openFile = () => {
  mkdirSync(dataDir(), { recursive: true });
  const file = path.join(dataDir(), "shop.db"), sample = path.join(process.cwd(), "db", "demo", "shop.db");
  if (tempData() && !existsSync(file)) copyFileSync(sample, file);
  const d = new DatabaseSync(file);
  d.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
  d.exec(readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));
  return d;
};
export const db = () => (store.scDb ??= onTurso() ? openTurso() : openFile());

const IDLE = 5000;
const reopen = () => {
  const old = store.scDb;
  store.scDb = undefined;
  try { old?.close(); } catch { /* kết nối đã hỏng */ }
};
/**
 * Bước chưa làm thay đổi dữ liệu: chuẩn bị câu lệnh hoặc mở giao dịch. Turso đóng kết nối để không, nên mở kết nối mới
 * sau vài giây nghỉ và thử lại một lần khi lỗi mạng. KHÔNG bọc bước ghi trong hàm này, tránh ghi hai lần.
 */
const ready = <T>(fn: (d: DatabaseSync) => T): T => {
  if (!onTurso() || store.scTx) return fn(db());
  if (Date.now() - (store.scUsed ?? 0) > IDLE) reopen();
  store.scUsed = Date.now();
  try {
    return fn(db());
  } catch (e) {
    if (!/hrana|stream|connection/i.test(String((e as Error)?.message))) throw e;
    reopen();
    return fn(db());
  }
};

type P = SQLInputValue[];
// Sao chép thành object thường để truyền được sang Client Component
export const all = <T>(sql: string, ...p: P) => ready((d) => d.prepare(sql)).all(...p).map((r) => ({ ...r })) as T[];
export const get = <T>(sql: string, ...p: P) => {
  const r = ready((d) => d.prepare(sql)).get(...p);
  return r ? ({ ...r } as T) : undefined;
};
export const run = (sql: string, ...p: P) => ready((d) => d.prepare(sql)).run(...p);

/** Giao dịch ghi. fn phải đồng bộ; ném lỗi thì hoàn tác toàn bộ. */
export const tx = <T>(fn: () => T): T => {
  ready((d) => d.exec("BEGIN IMMEDIATE"));
  store.scTx = true;
  try {
    const r = fn();
    db().exec("COMMIT");
    return r;
  } catch (e) {
    try { db().exec("ROLLBACK"); } catch { reopen(); }
    throw e;
  } finally {
    store.scTx = false;
  }
};
