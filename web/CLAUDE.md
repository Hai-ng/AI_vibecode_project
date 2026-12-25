@AGENTS.md

# Web Fox Shop
- Đọc `README.md` trước khi sửa. Giao diện và thông báo viết bằng tiếng Việt có dấu.
- Mỗi trang và mỗi server action cần quyền phải tự gọi `requireUser`, `requireStaff` hoặc `requireAdmin`; layout không đủ bảo vệ.
- Giá, tồn kho, giảm giá luôn tính lại ở máy chủ. Thay đổi tồn kho chỉ qua `moveStock()`, bên trong `tx()`; hàm truyền cho `tx()` phải đồng bộ.
- Lỗi cho người dùng: `throw new Fail("...")` trong `guard()`.
- Không tạo đánh giá giả, không báo thành công khi chưa thực hiện (email, thanh toán).
- Trước khi bàn giao: `npm run typecheck`, `npm run lint`, `npm run build`.
