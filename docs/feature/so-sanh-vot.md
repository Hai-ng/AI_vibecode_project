# So sánh vợt

- **Trạng thái:** Hoàn thành
- **Use case:** UC05
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Đặt thông số các cây vợt cạnh nhau để dễ quyết định.

## Cách hoạt động
- Bấm "Thêm vào so sánh" ở trang vợt, rồi mở bảng so sánh.
- Bảng gồm giá, hãng, trọng lượng, cán, cân bằng, độ cứng, mức căng, tình trạng hàng.

## Quy tắc nghiệp vụ
- Tối đa 3 vợt, chỉ áp dụng cho danh mục vợt.
- Danh sách lưu trong cookie 7 ngày.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/so-sanh`
- `src/actions/shop.ts` (`toggleCompare`)

## Cách kiểm tra
- Thêm 3 vợt, thêm cây thứ tư thì báo lỗi.

## Giới hạn
- Chưa có nút chỉ hiện điểm khác nhau như trong wireframe.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
