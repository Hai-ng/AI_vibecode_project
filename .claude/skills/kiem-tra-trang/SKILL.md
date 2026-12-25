---
name: kiem-tra-trang
description: Kiểm tra web bán hàng Fox Shop (web/) trước khi bàn giao hoặc đưa lên mạng, gồm mã nguồn, giao diện các cỡ màn hình, chức năng và dữ liệu mẫu còn sót.
---
1. Mã nguồn: trong `web/`, chạy lần lượt `npm run typecheck`, `npm run lint`, `npm run build`.
2. Chụp trang chủ, từng trang danh mục và trang quản trị ở 390px, 720px, 1440px bằng Chrome. Ảnh lưu ở thư mục tạm. Không cuộn ngang, chữ không đè nhau, dấu tiếng Việt không bị cắt.
3. Chức năng: đặt `DATA_DIR` sang thư mục tạm rồi `npm run db:seed`, tuyệt đối không thử trên `web/data`. Thử tìm và lọc, giỏ kèm đan cước, voucher, đặt hàng, hết hàng, hủy sau 30 phút, phân quyền nhân viên và quản trị viên.
4. Tìm dữ liệu mẫu còn sót: `0900 555`, `Đường Mẫu`, `example.com`, `Nội dung mẫu`, `Bản mẫu`.
5. Trước khi đưa `web/` lên mạng, đối chiếu mục "Đưa lên mạng" trong `web/README.md`; `PAYMENT_DEMO` phải tắt.
6. Tắt máy chủ đã bật để thử. Báo cáo: đạt, lỗi (kèm file và dòng), việc còn lại.
