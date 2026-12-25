# Fox Shop: web bán hàng (Next.js, SQLite)

Triển khai 19 use case trong `../docs/diagrams/use-case.puml`, theo wireframe ở `../docs/wireframes/`.

## Chạy trên máy

Cần Node.js 24 trở lên. SQLite có sẵn trong Node, không cần cài thêm.

```bash
npm install
npm run db:seed   # tạo dữ liệu mẫu và tài khoản quản trị, in mật khẩu một lần
npm run dev       # http://localhost:3000, quản trị ở /quan-tri
```

Cấu hình tùy chọn: chép `env.example` thành `.env`. Khi phát triển mà chưa có SMTP, nội dung email in ra terminal.

| Lệnh | Việc |
|---|---|
| `npm run build` rồi `npm start` | Chạy bản thật |
| `npm run typecheck`, `npm run lint` | Kiểm tra mã nguồn |
| `npm run tai-khoan -- email staff` | Tạo tài khoản, đổi vai trò hoặc đặt lại mật khẩu (`customer`, `staff`, `admin`) |

## Cấu trúc

- `db/schema.sql`: bảng dữ liệu, tự áp dụng khi mở cơ sở dữ liệu. Chỉ dùng `CREATE ... IF NOT EXISTS`, nên khi đổi cột của bảng đã có phải tự viết lệnh `ALTER TABLE`.
- `src/app/(shop)`: trang cho khách. `danh-muc/[id]` là trang riêng của từng danh mục; banner, hướng dẫn chọn, câu hỏi thường gặp lấy từ `CATEGORY` trong `src/lib/content.ts`. `src/app/quan-tri`: trang quản trị.
- `src/actions`: mọi thao tác ghi (`account`, `shop`, `admin`).
- `src/lib`: `orders` (tạo, hủy, hết hạn đơn, kho), `shop` (giỏ, voucher), `catalog` (tìm, lọc), `auth`, `config`, `content` (nội dung cố định, phí giao hàng).
- `data/`: `shop.db` và ảnh tải lên, không đưa lên git.

## Quy tắc nghiệp vụ

- Đơn trả trước giữ hàng 30 phút. Đơn quá hạn được hủy và hoàn kho ở lần truy cập kế tiếp. Khách bấm "Tôi đã chuyển khoản" thì ngừng tính giờ.
- Chỉ quản trị viên xác nhận chuyển khoản và xử lý lịch căng vợt. Nhân viên có đơn hàng, đan cước, kho.
- Còn vợt chưa đan xong thì không giao đơn được.
- Đổi trả trong 7 ngày từ khi hoàn thành đơn (`RETURN_DAYS` trong `src/lib/orders.ts`).

## Đưa lên mạng

- Cần máy chủ chạy Node lâu dài với ổ đĩa bền vững (VPS, hoặc container có volume), chạy **một** tiến trình, có HTTPS. Vercel không giữ được file SQLite nên phải dùng Turso, xem `docs/trien-khai.md`.
- Đặt `SITE_URL`, `SMTP_URL`, `MAIL_FROM`, `BANK_*`. Sao lưu `data/` định kỳ (dùng `VACUUM INTO` hoặc dừng ứng dụng trước khi chép).
- Chưa có: cổng VNPay/MoMo thật, API GHN/GHTK (phí đang cố định), hoàn tiền tự động.
