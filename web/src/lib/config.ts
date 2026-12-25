import "server-only";
const dev = process.env.NODE_ENV !== "production";
/** Dữ liệu nằm trên Turso (SQLite qua mạng) thay vì file trên máy */
export const onTurso = () => !!process.env.TURSO_DATABASE_URL;
/** Chạy trên Vercel mà không có Turso: dữ liệu chỉ nằm ở thư mục tạm */
export const tempData = () => !onTurso() && (process.env.VERCEL === "1" || process.env.DEMO === "1");
/** Hiện dòng báo chạy thử và chặn công cụ tìm kiếm. Đặt SHOP_LIVE=1 khi đã thay hết dữ liệu mẫu và bán thật. */
export const demo = () => (process.env.VERCEL === "1" || process.env.DEMO === "1") && process.env.SHOP_LIVE !== "1";
export const siteUrl = () => (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
/** Cổng thanh toán giả lập để chạy thử. VNPay/MoMo thật cần mã merchant và chưa được nối. */
export const demoPay = () => dev || process.env.PAYMENT_DEMO === "1";
export const bank = () =>
  process.env.BANK_ACCOUNT
    ? { name: process.env.BANK_NAME || "", account: process.env.BANK_ACCOUNT, owner: process.env.BANK_OWNER || "", sample: false }
    : dev ? { name: "Ngân hàng mẫu", account: "0000 0000 0000", owner: "FOX SHOP", sample: true } : null;
export const payMethods = () => [
  { id: "cod", name: "Trả tiền khi nhận hàng (COD)" },
  ...(bank() ? [{ id: "transfer", name: "Chuyển khoản ngân hàng" }] : []),
  ...(demoPay() ? [{ id: "vnpay", name: "VNPay, thẻ (chạy thử)" }, { id: "momo", name: "MoMo (chạy thử)" }] : []),
];
