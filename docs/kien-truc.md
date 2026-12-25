# Kiến trúc

## Công nghệ
Next.js 16 (App Router, Server Actions), React 19, TypeScript. SQLite qua `node:sqlite` có sẵn trong Node, không dùng ORM; bản trên Vercel dùng Turso qua `libsql` với cùng cách gọi đồng bộ (`src/lib/db.ts`). CSS thuần, không dùng bộ giao diện dựng sẵn. `three` và `@react-three/fiber` vẽ vợt 3D (chỉ tải ở trang chủ và trang vợt chưa có ảnh, khi máy hỗ trợ WebGL 2), `motion` cho chuyển động, `lucide-react` cho biểu tượng, `ViewTransition` của React cho chuyển ảnh giữa hai trang. `nodemailer` để gửi email.

Mọi trang dựng ở máy chủ khi có yêu cầu. Trình duyệt không gọi API riêng: trang đọc thẳng cơ sở dữ liệu, thao tác ghi đi qua server action.

## Thư mục trong `web/`
| Thư mục | Vai trò |
|---|---|
| `src/app/(shop)` | Trang cho khách |
| `src/app/quan-tri` | Trang quản trị |
| `src/app/anh/[name]` | Trả ảnh sản phẩm đã tải lên |
| `src/actions` | Thao tác ghi: `account.ts`, `shop.ts`, `admin.ts` |
| `src/lib` | Nghiệp vụ và tiện ích |
| `src/components` | Thành phần giao diện dùng chung |
| `src/styles` | CSS, nạp theo thứ tự trong `src/app/layout.tsx` |
| `db/schema.sql` | Cấu trúc bảng, áp dụng mỗi khi mở cơ sở dữ liệu |
| `scripts` | Tạo dữ liệu mẫu, tạo tài khoản |
| `data` | Cơ sở dữ liệu, ảnh tải lên, bản sao lưu; không đưa lên git |

## Các file chính trong `src/lib`
| File | Nội dung |
|---|---|
| `db.ts` | Mở cơ sở dữ liệu, `all`, `get`, `run`, giao dịch `tx` |
| `orders.ts` | Tạo, hủy, hết hạn đơn; `moveStock` thay đổi tồn kho |
| `shop.ts` | Giỏ hàng, voucher, kiểm tra thiếu hàng |
| `catalog.ts` | Tìm, lọc, sắp xếp sản phẩm |
| `auth.ts` | Phiên đăng nhập, `requireUser`, `requireStaff`, `requireAdmin` |
| `input.ts` | Đọc và kiểm tra dữ liệu form, `Fail`, `guard` |
| `content.ts` | Nội dung cố định: danh mục, cửa hàng, tin tức, chính sách, phí giao hàng |
| `config.ts` | Đọc biến môi trường, phương thức thanh toán |
| `mail.ts`, `upload.ts` | Gửi email, lưu ảnh |

## Luồng của một thao tác ghi
1. Form dùng `ActionForm` gọi server action.
2. Action kiểm tra quyền, rồi kiểm tra dữ liệu bằng các hàm trong `input.ts`.
3. Phần ghi nhiều bảng nằm trong `tx()`; lỗi ở bất kỳ bước nào thì hoàn tác tất cả.
4. Lỗi cho người dùng ném bằng `Fail` và hiện ngay dưới form, nội dung đã nhập được giữ lại.
5. `revalidatePath` làm mới dữ liệu trên giao diện.

## Nguyên tắc
- **Máy chủ quyết định giá.** Giá, tiền cước, voucher, tồn kho đều tính lại khi đặt hàng. Tổng tiền khác lúc khách xem thì từ chối và mời xem lại.
- **Quyền kiểm tra ở từng trang và từng action**, không dựa vào layout.
- **Đơn hàng giữ bản sao** tên, phiên bản và giá lúc mua, nên sửa sản phẩm không làm đổi đơn cũ.
- **Hết hạn đơn không dùng tác vụ nền.** `expireOrders()` chạy khi có người mở trang liên quan tới kho hoặc đơn.

## Bảo mật
- Mật khẩu băm bằng scrypt. Mã phiên và mã đặt lại mật khẩu chỉ lưu dạng băm.
- Cookie `httpOnly`, `sameSite=lax`, và `secure` ở bản chạy thật.
- Sai mật khẩu 8 lần thì khóa đăng nhập email đó 10 phút (lưu trong bộ nhớ, khởi động lại thì mất).
- Ảnh tải lên nhận diện theo nội dung file, chỉ nhận JPG, PNG, WebP tới 5 MB.
- Liên kết đơn hàng dùng mã ngẫu nhiên; ai có liên kết đều xem được đơn.

## Giới hạn kỹ thuật
Chạy một tiến trình trên một máy chủ. Muốn chạy nhiều máy chủ cần đổi sang cơ sở dữ liệu khác, ví dụ PostgreSQL.
