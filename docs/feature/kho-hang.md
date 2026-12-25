# Kho hàng

- **Trạng thái:** Hoàn thành
- **Use case:** UC15
- **Người dùng:** Nhân viên, Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Biết còn bao nhiêu hàng và vì sao số lượng thay đổi.

## Cách hoạt động
- Danh sách phiên bản, hàng sắp hết nằm trên cùng; tìm theo tên hoặc SKU.
- Nhập hoặc xuất kho kèm số lượng và lý do.
- Lịch sử kho hiện 30 thay đổi gần nhất, gồm cả bán và hoàn hàng.

## Quy tắc nghiệp vụ
- Tồn kho không bao giờ âm.
- Báo sắp hết khi tồn bằng hoặc thấp hơn mức cảnh báo, mặc định 3.
- Mọi thay đổi đi qua `moveStock()` để luôn có lịch sử.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/quan-tri/kho`
- `src/actions/admin.ts` (`adjustStock`), `src/lib/orders.ts` (`moveStock`)
- Bảng: `variants`, `stock_moves`

## Cách kiểm tra
- Nhập 5, xuất 2, tồn tăng 3 và có hai dòng lịch sử.

## Giới hạn
- Một kho chung, chưa tách theo cửa hàng.
- Cảnh báo chỉ hiện trong trang quản trị, chưa gửi email.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
