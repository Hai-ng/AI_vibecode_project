# Triển khai và vận hành

> Các bước dưới đây soạn cho Ubuntu và chưa chạy thử trên máy chủ thật. Hãy làm trên máy thử trước khi mở bán.

## Yêu cầu
- VPS có ổ đĩa bền vững, Node.js 24 trở lên, tên miền trỏ về VPS.
- Không dùng được Vercel hay Netlify, vì các nền tảng này không giữ file SQLite.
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

## Bản xem thử trên Vercel
Địa chỉ: https://vibeweb-foxshop.vercel.app (dự án `vibeweb-foxshop`). Chỉ để xem giao diện, **không dùng để bán hàng**.

- Khi có biến `VERCEL=1` hoặc `DEMO=1`, web dùng thư mục tạm và chép dữ liệu mẫu `web/db/demo/shop.db` (tạo lúc build) vào đó. Mỗi trang cho khách có dòng báo bản xem thử, và web chặn công cụ tìm kiếm.
- Vercel có thể chạy nhiều máy chủ cùng lúc, mỗi máy có dữ liệu riêng. Vì vậy giỏ hàng, đăng nhập và đơn hàng lúc có lúc mất. Xem sản phẩm, lọc, đọc bài thì bình thường.
- Muốn bán thật trên Vercel phải chuyển sang cơ sở dữ liệu và nơi lưu ảnh dùng chung qua mạng, hoặc đưa web lên VPS theo các bước ở trên.
- Biến trên Vercel: `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SITE_URL`, `PAYMENT_DEMO`. Đổi biến xong phải deploy lại.
- Deploy lại: trong `web/`, chạy `npx.cmd vercel deploy --prod`. Đẩy lên GitHub không tự deploy.
- Báo `TEAM_ACCESS_REQUIRED` khi deploy: nối tài khoản GitHub của chủ dự án vào Vercel tại https://vercel.com/account/settings/authentication rồi deploy lại.
