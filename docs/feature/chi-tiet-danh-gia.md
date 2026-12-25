# Chi tiết sản phẩm và đánh giá

- **Trạng thái:** Hoàn thành
- **Use case:** UC04, UC11
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Cho khách xem đủ thông tin trước khi mua và đọc đánh giá của người đã mua.

## Cách hoạt động
- Trang chi tiết có ảnh, giá, thông số, phiên bản, dịch vụ đan cước, tồn kho và đánh giá.
- Khách vào Tài khoản, mục Đánh giá, chọn số sao và viết nhận xét cho sản phẩm đã nhận.

## Quy tắc nghiệp vụ
- Chỉ đánh giá được sản phẩm trong đơn đã hoàn thành của chính mình.
- Mỗi dòng sản phẩm trong đơn đánh giá một lần, tối đa 1.000 ký tự.
- Không tạo đánh giá giả.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/san-pham/[slug]`, `tai-khoan/danh-gia`
- `src/actions/account.ts` (`sendReview`)
- Bảng: `products`, `reviews`

## Cách kiểm tra
- Hoàn thành một đơn, viết đánh giá, kiểm tra hiện ở trang sản phẩm với nhãn "Đã mua hàng".

## Giới hạn
- Mỗi sản phẩm chỉ có một ảnh.
- Chưa sửa, xóa hoặc duyệt được đánh giá; trang quản trị chưa có màn hình đánh giá.
- Khách mua nhanh không đánh giá được.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Vợt chưa có ảnh tải lên và chọn hình vẽ "Vợt" thì hiện mô hình 3D xoay được, có ghi "Hình dựng minh họa". Có ảnh thì hiện ảnh |
