import "server-only";
const dev = process.env.NODE_ENV !== "production";
/** Bản xem thử (Vercel): dữ liệu mẫu, không lưu lâu dài. Không dùng để bán hàng. */
export const demo = () => process.env.VERCEL === "1" || process.env.DEMO === "1";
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
