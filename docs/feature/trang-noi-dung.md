# Trang chủ và trang nội dung

- **Trạng thái:** Hoàn thành
- **Use case:** không có
- **Người dùng:** Khách vãng lai, Khách hàng
- **Cập nhật:** 2026-12-25

## Mục đích
Giới thiệu cửa hàng và dẫn khách tới sản phẩm.

## Cách hoạt động
- Trang chủ: banner vợt 3D, hotline, danh mục, flash sale kèm đồng hồ đếm ngược, sản phẩm nổi bật, thử mức căng cước, lời mời tư vấn, tin mới.
- Banner: tối đa 6 vợt còn hàng, vợt gắn nhãn bán chạy đứng trước. Bấm ô màu để đổi vợt, kéo để xoay, bấm tên để mở trang sản phẩm.
- Thử mức căng: kéo thanh trượt từ 9 đến 13 kg để xem mô tả trợ lực hay kiểm soát.
- Trên điện thoại, flash sale và sản phẩm nổi bật vuốt ngang.
- Trang Tin tức, Cửa hàng (lọc theo thành phố), Giới thiệu, Liên hệ, bốn trang chính sách.
- Có `sitemap.xml` và `robots.txt` cho công cụ tìm kiếm.

## Quy tắc nghiệp vụ
- Mục flash sale tự ẩn khi không có chương trình.
- Đồng hồ flash sale lấy giờ kết thúc sớm nhất trong các sản phẩm đang hiện.
- Máy không hỗ trợ WebGL 2 thì banner giữ tranh SVG và không tải thư viện 3D.
- Vợt 3D ngừng đung đưa khi máy đặt giảm chuyển động, và ngừng vẽ khi cuộn khỏi màn hình.

## Mã nguồn và dữ liệu
Đường dẫn tính từ `web/`.

- Trang: `src/app/(shop)/page.tsx`, `tin-tuc`, `cua-hang`, `gioi-thieu`, `lien-he`, `chinh-sach/[slug]`
- Thành phần: `src/components/hero.tsx`, `racket-view.tsx`, `racket-3d.tsx`, `tension-lab.tsx`, `countdown.tsx`
- Dữ liệu banner và flash sale: `topRackets`, `onSale`, `saleEnds` trong `src/lib/catalog.ts`
- Nội dung: `src/lib/content.ts`; riêng trang Giới thiệu nằm trong mã trang

## Cách kiểm tra
- Bấm từng ô màu ở banner: tên, giá và màu vợt đổi theo. Kéo ngang: vợt xoay.
- Mở từng mục trong menu và chân trang, không có liên kết hỏng.

## Giới hạn
- Tin tức, cửa hàng, chính sách và chữ ở banner chỉ sửa được trong mã nguồn.
- Mô hình 3D là hình minh họa dùng chung một dáng vợt, chỉ khác màu, không phải ảnh thật của sản phẩm.
- Thử mức căng là minh họa theo nguyên tắc chung, không phải số đo.
- Mã giảm giá mẫu vẫn là `SANCAU100`; muốn đổi thì tạo mã mới trong trang quản trị.
- Địa chỉ, số điện thoại và chính sách đang là dữ liệu mẫu.

## Lịch sử thay đổi
| Ngày | Thay đổi |
|---|---|
| 2026-12-25 | Viết tài liệu cho tính năng đã có |
| 2026-12-25 | Thêm dòng báo "Bản chạy thử" khi chạy trên Vercel, xem `docs/trien-khai.md` |
| 2026-12-25 | Đổi tên cửa hàng từ "Sân Cầu" thành "Fox Shop", logo đầu cáo, bảng màu xanh đêm và cam; tên mới áp dụng ở logo, tiêu đề trang, chân trang, tên chi nhánh và trang quản trị |
| 2026-12-25 | Làm mới giao diện: banner vợt 3D thay banner tự chuyển, ô danh mục lớn nhỏ, đếm ngược flash sale, thử mức căng cước |
