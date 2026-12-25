# Theo dõi đơn và đổi trả

- **Trạng thái:** Hoàn thành
- **Use case:** UC09
- **Người dùng:** Khách vãng lai, Khách hàng, Nhân viên
- **Cập nhật:** 2026-12-25

## Mục đích
Cho khách biết đơn tới đâu và gửi yêu cầu đổi trả.

## Cách hoạt động
- Khách có tài khoản xem mọi đơn trong Tài khoản, mục Đơn hàng.
- Khách mua nhanh xem đơn bằng liên kết riêng hiện sau khi đặt, cũng có trong email.
- Đơn đã hoàn thành có nút yêu cầu đổi hoặc trả từng sản phẩm.
- Nhân viên duyệt hoặc từ chối, rồi ghi nhận đã nhận hàng và chọn có nhập lại kho hay không.

## Quy tắc nghiệp vụ
- Đổi trả trong 7 ngày từ khi đơn hoàn thành (`RETURN_DAYS`), đang chờ chủ dự án xác nhận.
- Mỗi dòng sản phẩm gửi một yêu cầu, tính cho toàn bộ số lượng của dòng.
- Tiền hoàn trong báo cáo đã trừ phần voucher, không gồm phí giao hàng.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/tai-khoan/don-hang`, `don/[token]`; `src/app/quan-tri/don-hang`
- `src/actions/account.ts` (`requestReturn`, `cancelMine`), `src/actions/admin.ts` (`decideReturn`)
- Bảng: `returns`, `orders`

## Cách kiểm tra
- Hoàn thành đơn, gửi yêu cầu trả, duyệt, nhận hàng; tồn kho tăng lại.

## Giới hạn
- Cửa hàng tự chuyển tiền hoàn và tự gửi sản phẩm đổi; web không tạo đơn đổi mới.
- Khách mua nhanh không gửi yêu cầu đổi trả trên web được, cần gọi hotline.
- Chưa có trang tra cứu bằng mã đơn và số điện thoại; khách mất liên kết phải liên hệ cửa hàng.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
