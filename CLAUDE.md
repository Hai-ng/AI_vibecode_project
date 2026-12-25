# Fox Shop: shop cầu lông

Trả lời và viết nội dung bằng tiếng Việt có dấu.

## Cấu trúc
- `web/`: web bán hàng (Next.js, SQLite). Cách chạy ở `web/README.md`, quy tắc mã nguồn ở `web/CLAUDE.md`.
- `docs/README.md`: mục lục tài liệu (tổng quan, hướng dẫn khách hàng và quản trị, kiến trúc, cơ sở dữ liệu, triển khai). Thay đổi liên quan thì cập nhật file tương ứng.
- `docs/diagrams/`: sơ đồ PlantUML. `use-case.puml` là tổng quát 19 use case, `uc*.puml` là luồng chi tiết.
- `docs/wireframes/`: wireframe bấm được, mở `index.html`; nội dung màn hình ở `screens.js`.
- `docs/feature/`: tài liệu từng tính năng. **Bắt buộc cập nhật mỗi khi thêm, sửa hoặc bỏ tính năng**, theo `.claude/rules/tai-lieu-tinh-nang.md`.
- `.claude/`: `rules/` (quy tắc theo loại file), `skills/`, `agents/`, `hooks/`, `settings.json`.

## Ràng buộc nội dung
- Bố cục lấy cảm hứng từ fbshop.vn. Không dùng logo, ảnh, thông tin liên hệ hay đánh giá của họ.
- Không bịa đánh giá khách hàng, không báo thành công khi việc chưa thực hiện (đặt hàng, thanh toán, email).
- Giá, địa chỉ, số điện thoại, chính sách đang là dữ liệu mẫu. Giữ ghi chú "Bản mẫu" ở chân trang tới khi thay hết.
- Khi nghiệp vụ thay đổi, cập nhật sơ đồ và wireframe tương ứng.
