# Chế độ sáng, tối

- **Trạng thái:** Hoàn thành
- **Use case:** không có
- **Người dùng:** Khách vãng lai, Khách hàng, Nhân viên, Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Cho người dùng chọn nền sáng hoặc tối cho dễ nhìn.

## Cách hoạt động
- Máy tính: bấm biểu tượng mặt trăng hoặc mặt trời cạnh ô tìm kiếm. Trang quản trị có nút ở thanh trên cùng.
- Điện thoại: mở menu ☰, chọn **Chế độ tối** hoặc **Chế độ sáng**.
- Trang đổi màu ngay, không tải lại. Lựa chọn dùng chung cho trang bán hàng và quản trị.

## Quy tắc nghiệp vụ
- Mặc định là sáng, không theo cài đặt của máy.
- Lựa chọn lưu 1 năm trên trình duyệt đang dùng, không gắn với tài khoản.
- Hình sản phẩm giữ nền sáng dịu để thấy rõ màu hàng.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Nút: `src/components/theme-toggle.tsx`
- Đọc cookie `sc_theme` và gắn `data-theme` vào thẻ `<html>`: `src/app/layout.tsx`
- Hai bộ màu: đầu file `src/styles/base.css`

## Cách kiểm tra
- Bấm nút, tải lại trang, sang trang khác: chế độ vẫn giữ, không chớp màu.
- Chữ phải đọc được ở cả hai chế độ, gồm giỏ hàng, thanh toán và trang quản trị.

## Giới hạn
- Chưa có lựa chọn tự theo cài đặt sáng, tối của máy.
- Đổi trình duyệt hoặc xóa cookie thì phải chọn lại.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Tạo mới |
