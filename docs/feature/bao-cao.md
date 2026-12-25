# Báo cáo doanh thu

- **Trạng thái:** Hoàn thành
- **Use case:** UC17
- **Người dùng:** Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Xem tình hình bán hàng và sản phẩm bán chạy.

## Cách hoạt động
- Chọn 7, 30 hoặc 90 ngày.
- Hiện doanh thu, tiền đã hoàn, số đơn đã thu tiền, số đơn hủy, biểu đồ theo ngày và 10 sản phẩm bán chạy.

## Quy tắc nghiệp vụ
- Doanh thu tính theo ngày thu tiền, giờ Việt Nam, gồm phí giao hàng, không gồm đơn hủy.
- Tiền hoàn hiện riêng, chưa trừ vào doanh thu; tính theo ngày thu tiền của đơn gốc.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/quan-tri/bao-cao`
- Bảng: `orders`, `order_items`, `returns`

## Cách kiểm tra
- Hoàn thành một đơn COD, doanh thu hôm nay tăng đúng tổng tiền.

## Giới hạn
- Chưa xuất Excel và chưa tính lợi nhuận vì không lưu giá nhập.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
