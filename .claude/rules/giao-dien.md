---
paths:
  - "**/*.css"
  - "**/*.html"
  - "web/src/**/*.tsx"
---
# Quy tắc giao diện
- Dùng biến màu trong `:root`, không thêm mã màu mới khi đã có biến phù hợp.
- Font: Archivo (trục độ rộng `wdth`) cho tiêu đề, Be Vietnam Pro cho nội dung. Font thay thế phải hỗ trợ tiếng Việt.
- Dòng tiêu đề lớn cần `line-height` từ 1.1 trở lên để dấu tiếng Việt không chạm nhau.
- Vùng bấm tối thiểu 44px, ô nhập chữ tối thiểu 16px.
- Nút chỉ có biểu tượng phải có `aria-label`; giữ viền `:focus-visible`.
- Bảng màu Fox Shop: xanh đêm (`--deep`, `--g`) cho mảng nền tối, cam cáo (`--od`) cho nút và giá, mơ nhạt (`--warm`, `--y`) cho điểm nhấn phụ. Không thêm tông màu thứ ba; đỏ và xanh lá chỉ dùng cho thông báo lỗi, thành công.
- Có hai chế độ sáng, tối. Không viết cứng `#fff` hay màu chữ: nền dùng `--bg`, `--paper`, `--soft`; nút cam `--btn`; nút đậm `--solid` với chữ `--on-solid`; chữ trên nền luôn sáng dùng `--night`. Màu mới phải khai báo ở cả hai bộ trong `base.css`.
- Biểu tượng dùng `lucide-react`. Hình 3D phải tải lười, có tranh SVG thay thế và ghi rõ là minh họa.
- Tên `ViewTransition` không được trùng trên cùng một trang: chỉ dùng `morph` trong danh sách sản phẩm.
- Chuyển động phải tắt khi có `prefers-reduced-motion`.
