# Triển khai và vận hành

> Các bước dưới đây soạn cho Ubuntu và chưa chạy thử trên máy chủ thật. Hãy làm trên máy thử trước khi mở bán.

## Yêu cầu
- VPS có ổ đĩa bền vững, Node.js 24 trở lên, tên miền trỏ về VPS.
- Cách này dùng file SQLite. Vercel không giữ được file nên phải đi kèm Turso, xem mục "Chạy trên Vercel và Turso" bên dưới.
- HTTPS là bắt buộc: ở bản chạy thật, cookie đăng nhập và giỏ hàng chỉ gửi qua HTTPS.

## Biến môi trường
Chép `web/env.example` thành `web/.env`. Không đưa `.env` lên git.

| Biến | Ý nghĩa |
|---|---|
| `SITE_URL` | Địa chỉ web, dùng trong email và sitemap. Ví dụ `https://ten-mien.vn` |
| `DATA_DIR` | Thư mục dữ liệu, mặc định `data` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Chỉ dùng khi `db:seed` tạo quản trị viên đầu tiên |
| `SMTP_URL`, `MAIL_FROM` | Gửi email. Thiếu thì không gửi được email và khách không tự đặt lại mật khẩu được |
| `BANK_NAME`, `BANK_ACCOUNT`, `BANK_OWNER` | Tài khoản nhận tiền. Thiếu `BANK_ACCOUNT` thì ẩn cách chuyển khoản |
| `PAYMENT_DEMO` | `1` để hiện cổng thanh toán giả lập. **Phải để trống khi bán thật** |
| `INSECURE_COOKIES` | `1` để thử bản build qua HTTP. **Không dùng khi bán thật** |

## Cài lần đầu
```bash
cd /srv/san-cau/web
npm ci
npm run build
npm run db:seed        # bỏ qua nếu chép thư mục data có sẵn
npm start -- -H 127.0.0.1 -p 3000
```

Để web tự chạy lại, tạo `/etc/systemd/system/san-cau.service`:
```ini
[Unit]
After=network.target

[Service]
User=sancau
WorkingDirectory=/srv/san-cau/web
ExecStart=/usr/bin/npm start -- -H 127.0.0.1 -p 3000
Restart=always

[Install]
WantedBy=multi-user.target
```
Rồi chạy `systemctl enable --now san-cau`. Người dùng `sancau` cần quyền ghi vào `data` và `.next`.

Đặt reverse proxy có HTTPS phía trước. Với Caddy, `/etc/caddy/Caddyfile` chỉ cần:
```
ten-mien.vn {
  reverse_proxy 127.0.0.1:3000
}
```

## Cập nhật phiên bản
1. Sao lưu dữ liệu.
2. Chép mã mới, giữ nguyên `data` và `.env`.
3. `npm ci`, `npm run build`, rồi `systemctl restart san-cau`.

## Sao lưu
Lệnh này chạy được khi web đang hoạt động (đứng trong `web/`, tên file đích phải chưa tồn tại):
```bash
node -e 'new (require("node:sqlite").DatabaseSync)("data/shop.db").exec("VACUUM INTO \u0027data/backup/shop-"+Date.now()+".db\u0027")'
```
Chép thêm `data/uploads` và cất bản sao ở máy khác. Bản sao chứa thông tin khách, cần giữ kín.

**Khôi phục:** dừng web, cất `shop.db`, `shop.db-wal`, `shop.db-shm` sang chỗ khác, chép bản sao lưu thành `data/shop.db`, rồi chạy lại.

## Kiểm tra sau khi lên mạng
- Đặt một đơn COD và một đơn chuyển khoản, nhận được email xác nhận.
- Trang thanh toán không còn chữ "chạy thử".
- Đăng nhập quản trị, xử lý rồi hủy đơn thử, tồn kho trở về như cũ.

## Sự cố thường gặp
| Hiện tượng | Cách xử lý |
|---|---|
| Không mở được `localhost:3000` | Web chưa chạy. Bấm đúp `chay-web.bat` |
| "running scripts is disabled" | Dùng `npm.cmd` thay cho `npm` trong PowerShell |
| Đăng nhập xong vẫn bị hỏi đăng nhập | Đang dùng bản build qua HTTP. Dùng HTTPS |
| "database is locked" | Đóng DB Browser hoặc lưu thay đổi đang mở |
| Quên mật khẩu quản trị | `npm run tai-khoan -- email admin` |

## Chạy trên Vercel và Turso
Địa chỉ: https://vibeweb-foxshop.vercel.app (dự án Vercel `vibeweb-foxshop`, cơ sở dữ liệu Turso `foxshop-db`, gói Starter 0đ, đặt ở Tokyo).

- **Dữ liệu:** có biến `TURSO_DATABASE_URL` thì web dùng Turso qua thư viện `libsql`; không có thì dùng file SQLite. Dữ liệu trên mạng và trên máy là hai bản riêng.
- **Ảnh sản phẩm:** lưu trong bảng `images` trên Turso, tối đa 4 MB mỗi ảnh.
- **Lệnh build** (`npm run build:vercel`): tạo bảng còn thiếu, chỉ nạp dữ liệu mẫu khi chưa có sản phẩm nào. Deploy lại không ghi đè dữ liệu.
- **Sửa cột của bảng đã có:** build không tự làm, phải chạy lệnh `ALTER TABLE` trên Turso trước khi deploy.
- **Dòng báo "Bản chạy thử"** và việc chặn công cụ tìm kiếm tắt khi đặt `SHOP_LIVE=1`. Chỉ đặt khi đã thay hết dữ liệu mẫu và nhận giao hàng thật; đồng thời xóa `PAYMENT_DEMO`.
- **Biến trên Vercel:** `ADMIN_EMAIL`, `ADMIN_PASSWORD` (chỉ dùng lúc nạp dữ liệu lần đầu), `SITE_URL`, `PAYMENT_DEMO`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` (hai biến sau do Vercel tự gắn). Đổi biến xong phải deploy lại. Muốn đổi mật khẩu quản trị thì đổi trong mục Tài khoản trên web.
- **Deploy:** trong `web/`, chạy `npx.cmd vercel deploy --prod`. Đẩy lên GitHub không tự deploy.
- **Email** chưa gửi được cho tới khi đặt `SMTP_URL` và `MAIL_FROM`.
- Không có Turso, web trên Vercel dùng thư mục tạm: giỏ hàng, đăng nhập và đơn lúc có lúc mất.
- Báo `TEAM_ACCESS_REQUIRED` khi deploy: nối tài khoản GitHub của chủ dự án vào Vercel tại https://vercel.com/account/settings/authentication rồi deploy lại.
