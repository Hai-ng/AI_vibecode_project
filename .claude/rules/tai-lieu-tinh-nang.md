# Cập nhật docs/feature khi phát triển tính năng
Áp dụng mỗi khi thêm, sửa hoặc bỏ tính năng trong `web/`. Việc chỉ hoàn thành khi tài liệu đã cập nhật trong cùng lượt làm.

- Trước khi sửa: đọc file của tính năng đó trong `docs/feature/`, nếu có.
- Tính năng mới: chép `docs/feature/_mau.md` thành `docs/feature/<ten-tinh-nang>.md` (không dấu, nối bằng gạch ngang), rồi thêm một dòng vào bảng trong `docs/feature/README.md`.
- Sửa tính năng đã có: cập nhật chính file đó cho khớp hiện trạng và thêm một dòng vào "Lịch sử thay đổi". Không tạo file thứ hai cho cùng tính năng. Tính năng cũ chưa có file thì tạo file khi sửa tới.
- Bỏ tính năng: giữ file, đổi trạng thái thành "Đã bỏ" và ghi lý do.
- Chỉ ghi những gì mã nguồn đang làm thật. Phần giả lập hoặc chưa làm phải ghi rõ ở "Giới hạn". Không ghi mật khẩu, khóa hay dữ liệu khách.
- Không cần cập nhật khi sửa lỗi chính tả, định dạng, hoặc sửa mã mà hành vi không đổi.
- Nghiệp vụ thay đổi thì cập nhật cả sơ đồ và wireframe tương ứng.
- Khi báo cáo xong việc, nêu file tài liệu đã cập nhật.
- Thao tác của người dùng thay đổi (tên nút, thứ tự bước, màn hình) thì cập nhật cả `docs/huong-dan-khach-hang.md` hoặc `docs/huong-dan-quan-tri.md`, và chụp lại ảnh trong `docs/images/` bằng dữ liệu thử, không dùng dữ liệu khách thật.
