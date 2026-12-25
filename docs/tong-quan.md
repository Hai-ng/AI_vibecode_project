# Tổng quan dự án

## Mục tiêu
Cho khách mua dụng cụ cầu lông trực tuyến, chọn cước và mức căng ngay khi mua vợt; giúp cửa hàng quản lý đơn, đan cước, kho và khuyến mãi ở một nơi.

## Người dùng
| Vai trò | Làm được gì |
|---|---|
| Khách vãng lai | Xem, tìm, so sánh, dùng giỏ hàng, mua nhanh, gửi yêu cầu tư vấn, đặt lịch căng vợt |
| Khách hàng (`customer`) | Như trên, thêm sổ địa chỉ, theo dõi đơn, đổi trả, yêu thích, đánh giá |
| Nhân viên (`staff`) | Đơn hàng, đổi trả, đan cước, kho |
| Quản trị viên (`admin`) | Như nhân viên, thêm xác nhận chuyển khoản, lịch căng vợt, tư vấn, sản phẩm, khuyến mãi, báo cáo |

## Quyết định nghiệp vụ
| Quyết định | Nguồn |
|---|---|
| Khách mua nhanh không cần tài khoản | Chủ dự án chốt |
| Đơn trả trước giữ hàng 30 phút, quá hạn thì hủy và hoàn kho | Chủ dự án chốt |
| Chỉ quản trị viên xác nhận chuyển khoản | Chủ dự án chốt |
| Chỉ quản trị viên xử lý lịch căng vợt | Chủ dự án chốt |
| Khách bấm "Tôi đã chuyển khoản" thì ngừng tính 30 phút | Đề xuất khi thiết kế, đang áp dụng |
| Đổi trả trong 7 ngày từ khi đơn hoàn thành | Tạm đặt, **chờ chủ dự án xác nhận** |
| Phí giao cố định: GHN 30.000đ, GHTK 28.000đ | Tạm đặt, **chờ chủ dự án xác nhận** |

## Tình trạng
19 use case trong `diagrams/use-case.puml` đều đã có màn hình hoạt động. Phần chưa làm thật:

- **VNPay, MoMo:** chỉ có trang giả lập, cần mã merchant.
- **GHN, GHTK:** chưa gọi API; phí cố định, mã vận đơn nhập tay.
- **Email:** đã có mã gửi, cần cấu hình SMTP.
- **Hoàn tiền:** cửa hàng tự chuyển lại cho khách, web chỉ ghi nhận.
- **Mã QR chuyển khoản:** có trong wireframe, chưa có trên web.

## Trước khi mở bán
- [ ] Thay giá, tồn kho và thông số sản phẩm mẫu
- [ ] Thay ảnh vẽ bằng ảnh sản phẩm có quyền sử dụng
- [ ] Thay địa chỉ, số điện thoại, email, giờ mở cửa
- [ ] Viết bốn trang chính sách (đang là nội dung mẫu)
- [ ] Đối chiếu bảng size giày với từng hãng
- [ ] Đổi email và mật khẩu quản trị
- [ ] Cấu hình SMTP và tài khoản ngân hàng
- [ ] Xác nhận thời hạn đổi trả và phí giao hàng
- [ ] Xóa hoặc tắt hai mã giảm giá mẫu nếu không dùng
- [ ] Gỡ ghi chú "Bản mẫu" ở chân trang sau khi xong các mục trên

## Ràng buộc nội dung
Bố cục lấy cảm hứng từ fbshop.vn, nhưng không dùng logo, ảnh, thông tin liên hệ hay đánh giá của họ. Không đăng đánh giá không có thật.
