# Cơ sở dữ liệu

SQLite, file `web/data/shop.db`. Danh sách cột đầy đủ ở `web/db/schema.sql`; sơ đồ quan hệ ở [diagrams/csdl.puml](diagrams/csdl.puml).

**Quy ước:** tiền là số nguyên VND; thời gian là mili giây tính từ 1970 (UTC), hiển thị theo giờ Việt Nam; giá trị có/không là 1/0.

## Các bảng
| Bảng | Nội dung |
|---|---|
| `users` | Tài khoản, vai trò, mật khẩu đã băm |
| `sessions`, `reset_tokens` | Phiên đăng nhập, mã đặt lại mật khẩu |
| `addresses` | Sổ địa chỉ của khách |
| `categories` | Danh mục; mã danh mục cũng là địa chỉ trang `/danh-muc/<mã>` |
| `products` | Sản phẩm, giá, thông số vợt, ảnh. `search` là tên, hãng, danh mục đã bỏ dấu để tìm kiếm |
| `variants` | Phiên bản (SKU, màu, trọng lượng, cán, size) và **tồn kho** |
| `stock_moves` | Lịch sử nhập, xuất, bán, hoàn kho |
| `strings` | Loại cước và giá đan |
| `flash_sales`, `vouchers` | Khuyến mãi |
| `carts`, `cart_items` | Giỏ hàng theo cookie; giỏ không dùng 60 ngày bị dọn |
| `orders`, `order_items` | Đơn hàng và sản phẩm trong đơn |
| `returns` | Yêu cầu đổi trả, mỗi dòng sản phẩm một yêu cầu |
| `wishlist`, `reviews` | Yêu thích, đánh giá |
| `consults`, `bookings` | Yêu cầu tư vấn, lịch căng vợt |

View `product_view` thêm vào sản phẩm giá đang bán (`cur_price`, có tính flash sale), giá gạch ngang, tổng tồn, điểm đánh giá.

## Trạng thái đơn hàng (`orders.status`)
| Giá trị | Ý nghĩa | Đi tiếp |
|---|---|---|
| `pending_payment` | Chờ thanh toán, có hạn 30 phút | `pending_transfer`, `pending_confirm`, `cancelled` |
| `pending_transfer` | Khách báo đã chuyển khoản | `pending_confirm`, `cancelled` |
| `pending_confirm` | Chờ cửa hàng xác nhận | `processing`, `cancelled` |
| `processing` | Đang chuẩn bị, đan cước | `shipping`, `cancelled` |
| `shipping` | Đang giao | `completed`, `cancelled` |
| `completed` | Hoàn thành | |
| `cancelled` | Đã hủy, đã hoàn kho và lượt voucher | |

Trạng thái khác:
- Đan cước (`order_items.string_status`): `waiting`, `doing`, `done`; trống nếu không đan.
- Đổi trả (`returns.status`): `requested`, `approved`, `rejected`, `done`.
- Lịch hẹn (`bookings.status`): `new`, `accepted`, `waiting`, `doing`, `done`, `rejected`.

## Lưu ý khi sửa
- Sửa dữ liệu qua trang quản trị. Sửa thẳng `variants.stock` làm lịch sử kho sai lệch.
- Không xóa sản phẩm hoặc phiên bản đã có trong đơn; đặt `active = 0` cho sản phẩm.
- `schema.sql` chỉ tạo bảng chưa có. Thêm hoặc đổi cột của bảng đã có phải viết `ALTER TABLE` riêng và sao lưu trước.
- `shop.db-wal` và `shop.db-shm` chứa dữ liệu mới nhất, không được xóa khi web đang chạy.

## Bảng `images`
Chỉ dùng khi chạy với Turso: `name` (tên file ảnh) và `data` (nội dung ảnh). Chạy bằng file thì ảnh nằm trong `data/uploads`.
