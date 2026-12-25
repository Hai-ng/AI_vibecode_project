# Quản lý đơn hàng và đan cước

- **Trạng thái:** Hoàn thành
- **Use case:** UC14
- **Người dùng:** Nhân viên, Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Đưa đơn từ lúc nhận tới lúc giao xong, không bỏ sót vợt cần đan.

## Cách hoạt động
- Lọc đơn theo trạng thái, tìm theo mã đơn hoặc số điện thoại.
- Xác nhận đơn, giao cho vận chuyển kèm mã vận đơn, hoàn thành hoặc hủy.
- Màn hình Đan cước liệt kê vợt của đơn đang xử lý, đơn cũ xếp trước.

## Quy tắc nghiệp vụ
- Trạng thái đi đúng thứ tự: chờ xác nhận, đang xử lý, đang giao, hoàn thành.
- Còn vợt chưa đan xong thì không giao được.
- Hoàn thành đơn COD đồng thời ghi nhận đã thu tiền.
- Hủy phải có lý do; hàng và lượt voucher tự hoàn lại.
- Mỗi lần đổi trạng thái đơn gửi email cho khách nếu đã cấu hình SMTP.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/quan-tri/don-hang`, `dan-cuoc`
- `src/actions/admin.ts` (`moveOrder`, `setStringing`)
- Bảng: `orders`, `order_items`

## Cách kiểm tra
- Đơn có đan cước: thử giao khi chưa đan xong, hệ thống phải chặn.

## Giới hạn
- Chưa in phiếu giao hàng.
- Hủy đơn đã thanh toán thì cửa hàng tự hoàn tiền.
- Chưa lưu ai đã đổi trạng thái đơn.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
