# Tài khoản

- **Trạng thái:** Hoàn thành
- **Use case:** UC01, UC02
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Cho khách đăng ký, đăng nhập, đặt lại mật khẩu và lưu thông tin nhận hàng để mua nhanh hơn.

## Cách hoạt động
- Đăng ký bằng họ tên, số điện thoại, email, mật khẩu; xong thì đăng nhập luôn.
- Đăng nhập xong quay lại trang đang xem. Nhân viên và quản trị viên được đưa tới trang quản trị.
- Quên mật khẩu: nhập email, nhận liên kết có hiệu lực 30 phút và dùng một lần. Câu trả lời giống nhau dù email có tài khoản hay không.
- Trang Tài khoản: sửa họ tên, số điện thoại, đổi mật khẩu, quản lý sổ địa chỉ và địa chỉ mặc định.

## Quy tắc nghiệp vụ
- Mật khẩu ít nhất 8 ký tự. Mỗi email một tài khoản.
- Sai 8 lần thì khóa đăng nhập email đó 10 phút.
- Phiên đăng nhập kéo dài 30 ngày. Đổi mật khẩu thì các thiết bị khác bị đăng xuất.
- Sổ địa chỉ tối đa 20 địa chỉ.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/dang-nhap`, `dang-ky`, `quen-mat-khau`, `dat-lai-mat-khau`, `tai-khoan`
- `src/actions/account.ts`, `src/lib/auth.ts`, `src/lib/password.mjs`
- Bảng: `users`, `sessions`, `reset_tokens`, `addresses`

## Cách kiểm tra
- Đăng ký, thoát, đăng nhập lại.
- Khi chạy dev và chưa có SMTP, liên kết đặt lại mật khẩu in ra cửa sổ đang chạy web.
- Dùng lại liên kết lần hai thì bị từ chối.

## Giới hạn
- Chưa xác minh email khi đăng ký; chưa đổi được email.
- Chưa đăng nhập bằng Google hoặc Facebook.
- Bản chạy thật chưa cấu hình SMTP thì không tự đặt lại mật khẩu được.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Nút **Đăng nhập** có chữ ở đầu trang; sau khi đăng nhập đổi thành **Tài khoản** hoặc **Quản trị**. Điện thoại hiện biểu tượng và thêm mục cùng tên trong menu |
