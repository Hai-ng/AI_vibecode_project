# Đặt hàng và thanh toán

- **Trạng thái:** Hoàn thành (VNPay, MoMo còn giả lập)
- **Use case:** UC08, UC19
- **Người dùng:** Khách vãng lai, Khách hàng, Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Hoàn tất mua hàng, giữ hàng cho đơn trả trước và xác nhận tiền chuyển khoản.

## Cách hoạt động
- Điền người nhận hoặc chọn từ sổ địa chỉ, chọn vận chuyển và cách thanh toán, rồi xác nhận.
- Hệ thống tạo đơn, trừ kho, tính lượt voucher và xóa giỏ trong một giao dịch.
- COD: đơn vào "Chờ xác nhận".
- Chuyển khoản: hiện số tài khoản, nội dung là mã đơn và đồng hồ. Khách bấm "Tôi đã chuyển khoản", quản trị viên kiểm tra rồi xác nhận hoặc hủy.
- VNPay, MoMo: trang giả lập thành công hoặc thất bại; thất bại thì thử lại hoặc đổi sang COD.
- Hết hàng: báo rõ sản phẩm, số cần, số còn; nội dung form được giữ.

## Quy tắc nghiệp vụ
- Đơn trả trước giữ hàng 30 phút, quá hạn thì hủy và hoàn kho.
- Khách báo đã chuyển khoản thì ngừng tính giờ; hàng được giữ tới khi quản trị viên xử lý.
- Tổng tiền khác lúc khách xem thì từ chối và mời xem lại.
- Phí giao cố định: GHN 30.000đ, GHTK 28.000đ.
- Khách tự hủy được khi đơn chưa thanh toán và cửa hàng chưa xác nhận.
- Chỉ quản trị viên xác nhận chuyển khoản.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/thanh-toan`, `don/[token]`, `thanh-toan-thu/[token]`; `src/app/quan-tri/don-hang`
- `src/actions/shop.ts` (`checkout`, `claimTransfer`, `switchToCod`, `demoPayment`), `src/actions/admin.ts` (`decideTransfer`), `src/lib/orders.ts`
- Bảng: `orders`, `order_items`, `stock_moves`
- Sơ đồ: `docs/diagrams/uc08-dat-hang-thanh-toan.puml`

## Cách kiểm tra
- Đặt đủ bốn cách thanh toán.
- Hai trình duyệt cùng mua món cuối: người sau được báo hết hàng.
- Để quá 30 phút: đơn hủy, tồn kho trở lại.

## Giới hạn
- VNPay và MoMo là giả lập, ẩn ở bản chạy thật.
- Chưa gọi API GHN, GHTK. Chưa có mã QR chuyển khoản.
- Email chỉ gửi khi đã cấu hình SMTP.
- Đơn quá hạn được hủy ở lần có người mở trang liên quan, không đúng từng giây.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
