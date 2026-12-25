---
name: them-san-pham
description: Thêm, sửa giá hoặc ẩn sản phẩm của Fox Shop. Dùng khi người dùng đưa tên, giá, khuyến mãi hoặc danh sách sản phẩm cần cập nhật.
argument-hint: "[tên sản phẩm, hãng, giá, giá cũ]"
---
Yêu cầu: $ARGUMENTS

Thiếu tên hoặc giá thì hỏi, không tự đoán. Không bịa thông số kỹ thuật. Giá cũ phải lớn hơn giá bán.

Sản phẩm nằm trong cơ sở dữ liệu `web/data/shop.db`.
- Một vài sản phẩm: hướng dẫn người dùng làm ở `/quan-tri/san-pham`, rồi nhập kho ở `/quan-tri/kho`.
- Danh sách dài: viết script Node dùng một lần với `node:sqlite`, chạy trong một giao dịch. Trước khi chạy, sao lưu bằng `VACUUM INTO` và cho người dùng xem danh sách sẽ ghi. Điền cột `search` bằng `plain()` trong `web/src/lib/text.mjs`; mỗi sản phẩm cần ít nhất một dòng `variants`; tồn kho phải có dòng `stock_moves` tương ứng.
- Ngừng bán thì đặt `active=0`, không xóa dòng vì đơn hàng cũ còn tham chiếu.
- `web/db/seed-products.json` chỉ là dữ liệu mẫu ban đầu, sửa file này không đổi sản phẩm đang bán.
- Thêm danh mục mới: tạo ở `/quan-tri/san-pham`, rồi thêm nội dung riêng của trang vào `CATEGORY` trong `web/src/lib/content.ts`.
