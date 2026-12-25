# Sản phẩm yêu thích

- **Trạng thái:** Hoàn thành
- **Use case:** UC10
- **Người dùng:** Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Lưu sản phẩm để xem lại sau.

## Cách hoạt động
- Bấm hình trái tim ở thẻ sản phẩm hoặc trang chi tiết để lưu, bấm lần nữa để bỏ.
- Chưa đăng nhập thì chuyển tới trang đăng nhập, xong quay lại trang đang xem.

## Quy tắc nghiệp vụ
- Danh sách gắn với tài khoản, dùng được trên mọi thiết bị.
- Sản phẩm ngừng bán không hiện trong danh sách.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/tai-khoan/yeu-thich`
- `src/actions/account.ts` (`toggleWish`)
- Bảng: `wishlist`

## Cách kiểm tra
- Lưu một sản phẩm, đăng nhập ở trình duyệt khác và kiểm tra vẫn còn.

## Giới hạn
- Sau khi đăng nhập, khách phải bấm lại trái tim.
- Chưa có "Báo khi có hàng" như trong wireframe.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
