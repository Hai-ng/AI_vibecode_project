export const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
const tz = "Asia/Ho_Chi_Minh";
export const day = (t: number) => new Date(t).toLocaleDateString("vi-VN", { timeZone: tz, day: "2-digit", month: "2-digit", year: "numeric" });
export const time = (t: number) => new Date(t).toLocaleTimeString("vi-VN", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
export const when = (t: number) => `${time(t)} ${day(t)}`;
/** "2026-12-24T14:00" (giờ Việt Nam) thành mili giây; sai định dạng trả về NaN */
export const vnTime = (s: string) => (/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(s) ? Date.parse(s + ":00+07:00") : NaN);
/** Mili giây thành "2026-12-24" theo giờ Việt Nam */
export const isoDay = (t: number) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10);
export const kg = (n: number) => n.toLocaleString("vi-VN") + " kg";
export const variantLabel = (v: { color: string; weight: string; grip: string; size: string }) =>
  [v.color, [v.weight, v.grip].filter(Boolean).join("/"), v.size && `Size ${v.size}`].filter(Boolean).join(", ") || "Tiêu chuẩn";
export const now = () => Date.now();
