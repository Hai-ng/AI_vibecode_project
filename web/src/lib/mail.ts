import "server-only";
import nodemailer from "nodemailer";

export const mailReady = () => !!process.env.SMTP_URL && !!process.env.MAIL_FROM;
/** Gửi email. Chưa cấu hình SMTP: khi phát triển in ra terminal, khi chạy thật chỉ ghi lỗi. Không làm hỏng đơn hàng. */
export const sendMail = async (to: string, subject: string, text: string) => {
  if (!mailReady()) {
    if (process.env.NODE_ENV !== "production") console.log(`\n--- EMAIL (chưa cấu hình SMTP) ---\nĐến: ${to}\nTiêu đề: ${subject}\n${text}\n---\n`);
    else console.error("Chưa gửi được email: thiếu SMTP_URL hoặc MAIL_FROM.");
    return false;
  }
  try {
    await nodemailer.createTransport(process.env.SMTP_URL!).sendMail({ from: process.env.MAIL_FROM, to, subject, text });
    return true;
  } catch (e) {
    console.error("Gửi email thất bại:", e);
    return false;
  }
};
