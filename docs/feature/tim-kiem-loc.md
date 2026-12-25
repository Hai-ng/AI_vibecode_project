# Tìm kiếm và lọc sản phẩm

- **Trạng thái:** Hoàn thành
- **Use case:** UC03
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Giúp khách tìm nhanh sản phẩm hợp lối chơi, size và ngân sách.

## Cách hoạt động
- Ô tìm kiếm trên đầu trang tìm theo tên, hãng, danh mục; gõ có dấu hay không dấu đều được.
- Lọc theo thương hiệu, giá, size. Với vợt có thêm trọng lượng, chu vi cán, điểm cân bằng, độ cứng.
- Sắp xếp: bán chạy, mới nhất, giá tăng, giá giảm. Mỗi trang 12 sản phẩm.
- Không có kết quả: hiện "Không tìm thấy sản phẩm phù hợp", nút Xóa bộ lọc và 3 sản phẩm được quan tâm.

## Quy tắc nghiệp vụ
- Trọng lượng, cán và size phải cùng có trên một phiên bản còn hàng.
- Lọc và sắp xếp theo giá đang bán, đã tính flash sale.
- Bán chạy tính theo số lượng trong đơn chưa hủy, sau đó tới nhãn bán chạy.
- Bộ lọc nằm trên địa chỉ trang nên chia sẻ được.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/san-pham`, `danh-muc/[id]`
- `src/components/product-list.tsx`, `src/components/filters.tsx`, `src/lib/catalog.ts`
- Bảng: `products`, `variants`; view `product_view`

## Cách kiểm tra
- Tìm "giay yonex" ra giày Yonex.
- Ở trang Vợt, chọn Yonex và Nặng đầu, chỉ còn vợt khớp cả hai.

## Giới hạn
- Chưa gợi ý khi đang gõ và chưa sửa lỗi gõ sai.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
