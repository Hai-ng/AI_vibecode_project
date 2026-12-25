# Giỏ hàng, đan cước và voucher

- **Trạng thái:** Hoàn thành
- **Use case:** UC06, UC07
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Cho khách chọn vợt kèm cước, mức căng và xem đúng số tiền trước khi thanh toán.

## Cách hoạt động
- Chọn phiên bản, loại cước, mức căng, quấn cán, sơn logo; tạm tính đổi ngay.
- "Thêm vào giỏ hàng" để mua tiếp, "Mua ngay" để tới thẳng thanh toán.
- Trong giỏ: đổi số lượng, xóa, nhập mã giảm giá.
- Thiếu hàng hoặc voucher hết hiệu lực thì báo rõ và chặn thanh toán.

## Quy tắc nghiệp vụ
- Mức căng 9 đến 13 kg, bước 0,5 kg, mặc định theo khuyến nghị của vợt.
- Tiền cước tính theo từng cây. Quấn cán miễn phí. Sơn logo miễn phí, chỉ chọn được khi có đan cước.
- Cùng vợt khác cấu hình đan là hai dòng, nhưng tính chung khi kiểm tra tồn kho.
- Mỗi lần thêm và mỗi dòng trong giỏ (khi sửa) tối đa 20 sản phẩm.
- Voucher kiểm tra thời gian, số lượt, đơn tối thiểu, mức giảm tối đa. Mỗi giỏ một mã.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/san-pham/[slug]`, `gio-hang`
- `src/components/buy-box.tsx`, `src/actions/shop.ts`, `src/lib/shop.ts`
- Bảng: `carts`, `cart_items`, `strings`, `vouchers`
- Sơ đồ: `docs/diagrams/uc06-them-vot-dan-cuoc.puml`

## Cách kiểm tra
- Vợt 5.590.000đ kèm Exbolt 63 phải ra 5.840.000đ.
- Nhập `SANCAU100` thì giảm 100.000đ.

## Giới hạn
- Giỏ gắn với trình duyệt, không theo tài khoản sang thiết bị khác.
- Chưa giới hạn số lần mỗi khách dùng một voucher.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Thêm khung giỏ hàng nhanh (`src/components/mini-cart.tsx`): hiện món vừa thêm và tạm tính, tự ẩn sau 6 giây, dừng đếm khi rê chuột |
