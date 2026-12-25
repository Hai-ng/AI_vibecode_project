// Đọc và kiểm tra dữ liệu form. Lỗi hiển thị được cho người dùng dùng class Fail.
export class Fail extends Error {}
export type Result = { ok?: string; error?: string } | undefined;

export const str = (fd: FormData, k: string, label: string, max = 200, required = true) => {
  const v = String(fd.get(k) ?? "").trim();
  if (required && !v) throw new Fail(`Vui lòng nhập ${label}.`);
  if (v.length > max) throw new Fail(`${label} quá dài (tối đa ${max} ký tự).`);
  return v;
};
export const int = (fd: FormData, k: string, label: string, min = 0, max = 1e9) => {
  const s = String(fd.get(k) ?? "").trim(), n = Number(s);
  if (!s || !Number.isInteger(n) || n < min || n > max) throw new Fail(`${label} không hợp lệ.`);
  return n;
};
export const pick = <T extends string>(fd: FormData, k: string, list: readonly T[], label: string) => {
  const v = String(fd.get(k) ?? "") as T;
  if (!list.includes(v)) throw new Fail(`Vui lòng chọn ${label}.`);
  return v;
};
export const phone = (fd: FormData, k = "phone") => {
  const v = str(fd, k, "số điện thoại", 20).replace(/[ .-]/g, "");
  if (!/^(0|\+84)\d{9,10}$/.test(v)) throw new Fail("Số điện thoại không hợp lệ.");
  return v;
};
export const email = (fd: FormData, k = "email") => {
  const v = str(fd, k, "email", 200).toLowerCase();
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v)) throw new Fail("Email không hợp lệ.");
  return v;
};
/** Mức căng 9 đến 13 kg, bước 0,5 */
export const tension = (fd: FormData, k = "tension") => {
  const n = Number(fd.get(k));
  if (!(n >= 9 && n <= 13) || n * 2 !== Math.round(n * 2)) throw new Fail("Mức căng phải từ 9 đến 13 kg.");
  return n;
};
/** Bọc thân server action: Fail thành thông báo, lỗi khác (kể cả redirect) ném tiếp */
export const guard = async (fn: () => Promise<Result | void> | Result | void): Promise<Result> => {
  try {
    return (await fn()) ?? undefined;
  } catch (e) {
    if (e instanceof Fail) return { error: e.message };
    throw e;
  }
};
