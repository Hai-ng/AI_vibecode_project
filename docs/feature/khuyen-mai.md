# Voucher và flash sale

- **Trạng thái:** Hoàn thành
- **Use case:** UC16
- **Người dùng:** Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Chạy chương trình giảm giá có thời hạn.

## Cách hoạt động
- Tạo mã giảm theo số tiền hoặc phần trăm; bật, tắt khi cần.
- Tạo flash sale cho một sản phẩm trong khoảng thời gian.
- Sản phẩm flash sale hiện ở trang chủ và có nhãn riêng.

## Quy tắc nghiệp vụ
- Giá flash sale phải thấp hơn giá bán; một sản phẩm không có hai flash sale trùng thời gian.
- Hủy đơn thì trả lại lượt dùng voucher.
- Voucher và flash sale dùng chung được trong một đơn.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/quan-tri/khuyen-mai`
- `src/actions/admin.ts` (`saveVoucher`, `toggleVoucher`, `saveFlash`, `removeFlash`)
- Bảng: `vouchers`, `flash_sales`

## Cách kiểm tra
- Tạo flash sale, kiểm tra giá ở trang sản phẩm và trong giỏ.

## Giới hạn
- Chưa sửa được mã đã tạo; hãy tắt và tạo mã mới.
- Chưa giới hạn số lượng bán trong flash sale.
- Chưa có voucher riêng cho từng khách hoặc danh mục.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Trang chủ hiện đồng hồ đếm ngược của flash sale |
