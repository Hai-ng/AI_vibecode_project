# Tư vấn và lịch căng vợt

- **Trạng thái:** Hoàn thành
- **Use case:** UC12, UC18
- **Người dùng:** Khách vãng lai, Khách hàng, Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Nhận yêu cầu tư vấn và cho khách hẹn giờ mang vợt tới căng.

## Cách hoạt động
- Khách gửi yêu cầu tư vấn ở `/tu-van` hoặc lời nhắn ở `/lien-he`.
- Khách đặt lịch: chọn cửa hàng, ngày, giờ, loại cước, mức căng.
- Quản trị viên nhận, đổi giờ hoặc từ chối lịch, rồi cập nhật: đã nhận vợt, đang đan, đan xong.
- Yêu cầu tư vấn được đánh dấu "Đã gọi" sau khi liên hệ.

## Quy tắc nghiệp vụ
- Đặt lịch trong 60 ngày tới, theo khung giờ có sẵn.
- Lịch chỉ chắc chắn sau khi cửa hàng gọi xác nhận.
- Chỉ quản trị viên xử lý.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/tu-van`, `lien-he`; `src/app/quan-tri/lich-hen`
- `src/actions/shop.ts` (`sendConsult`, `sendBooking`), `src/actions/admin.ts` (`updateBooking`, `closeConsult`)
- Bảng: `consults`, `bookings`

## Cách kiểm tra
- Đặt lịch, nhận lịch và chuyển qua các bước tới "Đã xong".

## Giới hạn
- Chưa giới hạn số lịch trong một khung giờ.
- Chưa tự nhắn tin hoặc gửi email; cửa hàng phải gọi khách.
- Khách chưa tự xem hoặc hủy lịch.
- Chưa có biện pháp chống gửi form hàng loạt.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
