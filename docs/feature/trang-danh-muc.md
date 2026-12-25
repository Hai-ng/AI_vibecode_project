# Trang danh mục

- **Trạng thái:** Hoàn thành
- **Use case:** UC03
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Mỗi danh mục có trang riêng, vừa bán hàng vừa hướng dẫn chọn.

## Cách hoạt động
- Địa chỉ `/danh-muc/<mã>`: `vot`, `giay`, `balo`, `quan-ao`, `qua-cau`, `phu-kien`.
- Mỗi trang có banner, lối chọn nhanh, danh sách kèm bộ lọc, hướng dẫn, câu hỏi thường gặp, bài viết liên quan.
- Trang Vợt có thêm bảng giá đan cước; trang Giày có thêm bảng size.
- Địa chỉ cũ `/san-pham?loai=vot` tự chuyển sang trang mới.

## Quy tắc nghiệp vụ
- Danh mục lấy từ cơ sở dữ liệu và tự hiện ở menu, chân trang, trang chủ.
- Danh mục mới chưa có nội dung riêng vẫn hiển thị, chỉ thiếu phần hướng dẫn.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/danh-muc/[id]/page.tsx`
- Nội dung riêng: `CATEGORY` trong `src/lib/content.ts`
- Bảng: `categories`

## Cách kiểm tra
- Mở sáu trang danh mục, bấm từng lối chọn nhanh và kiểm tra bộ lọc được áp dụng.

## Giới hạn
- Nội dung hướng dẫn chỉ sửa được trong mã nguồn.
- Bảng size là số tham khảo chung, cần đối chiếu từng hãng.
- Quần áo, Quả cầu và Phụ kiện mới có 2 sản phẩm mẫu mỗi loại.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Giao diện mới; thẻ vợt hiện điểm cân bằng và độ cứng; ảnh chuyển mượt sang trang chi tiết trên trình duyệt hỗ trợ |
