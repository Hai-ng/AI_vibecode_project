# Quản lý sản phẩm và danh mục

- **Trạng thái:** Hoàn thành
- **Use case:** UC13
- **Người dùng:** Quản trị viên
- **Cập nhật:** 2026-12-25

## Mục đích
Cập nhật hàng bán mà không cần sửa mã nguồn.

## Cách hoạt động
- Thêm, sửa sản phẩm: tên, hãng, giá, giá cũ, mô tả, thông số vợt, ảnh, trạng thái bán.
- Thêm, sửa phiên bản: SKU, màu, trọng lượng, cán, size, mức báo sắp hết.
- Thêm, đổi tên danh mục; thêm loại cước và sửa giá đan.

## Quy tắc nghiệp vụ
- Giá cũ phải cao hơn giá bán. SKU không được trùng.
- Ảnh JPG, PNG hoặc WebP, tối đa 5 MB. Chưa có ảnh thì dùng hình vẽ.
- Ngừng bán bằng cách bỏ chọn "Đang bán", không xóa.
- Tồn kho chỉ thay đổi ở màn hình Kho hàng.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/quan-tri/san-pham`
- `src/actions/admin.ts` (`saveProduct`, `saveVariant`, `saveCategory`, `saveString`), `src/lib/upload.ts`
- Bảng: `products`, `variants`, `categories`, `strings`; ảnh ở `data/uploads`

## Cách kiểm tra
- Tạo sản phẩm có ảnh, thêm phiên bản, nhập kho và mua thử.

## Giới hạn
- Chưa xóa được sản phẩm, phiên bản, danh mục hay loại cước.
- Dịch vụ đan cước và thông số vợt chỉ áp dụng cho danh mục mã `vot`.
- Chưa nhập hàng loạt từ Excel.
- Đổi tên danh mục không cập nhật từ khóa tìm của sản phẩm cũ cho tới khi lưu lại sản phẩm.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Khi chạy với Turso, ảnh lưu trong bảng `images`, tối đa 4 MB; chạy bằng file vẫn lưu ở `data/uploads`, tối đa 5 MB |
