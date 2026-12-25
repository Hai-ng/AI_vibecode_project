# Hướng dẫn quản trị

Dành cho nhân viên và quản trị viên cửa hàng. Ảnh chụp dùng dữ liệu mẫu.

- [Đăng nhập và phân quyền](#đăng-nhập-và-phân-quyền)
- [Việc cần làm mỗi ngày](#việc-cần-làm-mỗi-ngày)
- [Xử lý đơn hàng](#xử-lý-đơn-hàng)
- [Đan cước](#đan-cước)
- [Hủy đơn và đổi trả](#hủy-đơn-và-đổi-trả)
- [Kho hàng](#kho-hàng)
- [Sản phẩm](#sản-phẩm)
- [Khuyến mãi](#khuyến-mãi)
- [Lịch căng vợt và tư vấn](#lịch-căng-vợt-và-tư-vấn)
- [Báo cáo](#báo-cáo)
- [Tài khoản nhân viên](#tài-khoản-nhân-viên)
- [Xử lý tình huống](#xử-lý-tình-huống)

## Đăng nhập và phân quyền
Mở `/quan-tri` (trên máy đang chạy web: http://localhost:3000/quan-tri), hoặc bấm nút **Đăng nhập** ở trang bán hàng. Đăng nhập xong, nút này đổi thành **Quản trị**.

Muốn đổi nền sáng hoặc tối, bấm biểu tượng mặt trăng hoặc mặt trời ở thanh trên cùng.

| Việc | Nhân viên | Quản trị viên |
|---|:---:|:---:|
| Đơn hàng, đổi trả | ✓ | ✓ |
| Đan cước | ✓ | ✓ |
| Kho hàng | ✓ | ✓ |
| Xác nhận chuyển khoản | | ✓ |
| Lịch căng vợt, tư vấn | | ✓ |
| Sản phẩm, danh mục, giá cước | | ✓ |
| Khuyến mãi, báo cáo | | ✓ |

Nhân viên không thấy menu của các việc dành cho quản trị viên.

## Việc cần làm mỗi ngày
Số đỏ cạnh menu là số việc đang chờ. Nên xem theo thứ tự:
1. **Đơn hàng:** đơn chờ xác nhận chuyển khoản và đơn mới.
2. **Đan cước:** vợt đang chờ đan.
3. **Lịch căng vợt, tư vấn:** lịch mới và khách chờ gọi lại.
4. **Kho hàng:** sản phẩm sắp hết.

Trang không tự báo khi có đơn mới, bạn cần tải lại trang để cập nhật.

## Xử lý đơn hàng
Vào **Đơn hàng**. Lọc theo trạng thái ở hàng nút phía trên, hoặc tìm bằng mã đơn, số điện thoại. Bấm vào đơn để mở.

![Đơn chờ xác nhận chuyển khoản](images/qt-don-hang.jpg)

| Trạng thái | Việc cần làm |
|---|---|
| Chờ thanh toán | Không cần làm gì. Quá 30 phút đơn tự hủy |
| Chờ xác nhận chuyển khoản | Quản trị viên mở ứng dụng ngân hàng, đối chiếu **số tiền** và **nội dung là mã đơn**. Đúng thì bấm **Đã nhận đủ**, không thấy tiền thì bấm **Không nhận được tiền, hủy đơn** |
| Chờ xác nhận | Kiểm tra địa chỉ, gọi khách nếu cần, bấm **Xác nhận đơn** |
| Đang xử lý | Đóng gói. Có vợt cần đan thì đan xong trước. Nhập **Mã vận đơn**, bấm **Giao cho vận chuyển** |
| Đang giao | Khách đã nhận thì bấm **Đã giao xong**. Đơn COD có nút **Đã giao, đã thu ...**, chỉ bấm khi đã thu tiền |

> Đừng chỉ dựa vào việc khách bấm "Tôi đã chuyển khoản" hoặc gửi ảnh chụp. Hãy xem tiền đã vào tài khoản chưa.

## Đan cước
Vào **Đan cước**. Danh sách chỉ có vợt của đơn **Đang xử lý**, đơn cũ nằm trên.

1. Xem cột **Yêu cầu** để biết loại cước, mức căng, quấn cán, sơn logo.
2. Bắt đầu đan thì bấm **Đang đan**.
3. Xong thì bấm **Đã đan xong**. Bấm nhầm thì chọn lại trạng thái cũ.

![Danh sách vợt cần đan](images/qt-dan-cuoc.jpg)

Mọi vợt trong đơn đan xong thì mới giao được đơn đó.

## Hủy đơn và đổi trả
**Hủy đơn:** mở đơn, bấm **Hủy đơn**, nhập lý do rồi bấm **Hủy đơn, hoàn kho**. Hàng và lượt dùng voucher tự hoàn lại. Đơn đã thanh toán thì bạn phải **tự chuyển tiền lại cho khách**.

**Đổi trả:** vào **Đơn hàng → Đổi trả**.
1. Đọc lý do, bấm **Duyệt** hoặc **Từ chối**.
2. Gọi khách, thống nhất cách gửi hàng.
3. Nhận được hàng, kiểm tra tình trạng. Hàng hỏng thì bỏ chọn **Nhập lại vào kho**. Bấm **Đã nhận hàng trả**.
4. Tự chuyển tiền hoàn, hoặc gửi sản phẩm đổi. Gửi sản phẩm đổi thì vào **Kho hàng** xuất kho, ghi lý do "Đổi hàng đơn SC…".

## Kho hàng
Hàng sắp hết nằm trên cùng. Bấm **Sắp hết hoặc đã hết** để chỉ xem nhóm này, hoặc tìm theo tên, SKU.

1. Chọn **Nhập** hoặc **Xuất**.
2. Nhập số lượng và lý do, ví dụ "hàng về ngày 25/12" hoặc "hỏng khi trưng bày".
3. Bấm **Lưu**.

![Nhập và xuất kho](images/qt-kho.jpg)

Bán hàng tại cửa hàng cũng cần xuất kho ở đây, để web không bán quá số hàng thật. **Lịch sử kho** cuối trang ghi 30 thay đổi gần nhất và người thực hiện.

## Sản phẩm
**Thêm sản phẩm**
1. Vào **Sản phẩm → Thêm sản phẩm**.
2. Điền tên, thương hiệu, danh mục, giá bán. **Giá cũ** chỉ điền khi đang giảm giá.
3. Chọn ảnh JPG, PNG hoặc WebP, tối đa 5 MB, nên dùng ảnh vuông. Chưa có ảnh thì web dùng hình vẽ.
4. Bấm **Lưu sản phẩm**.
5. Ở mục **Phiên bản**, nhập SKU và thông số rồi bấm **Thêm**. Vợt điền trọng lượng (`4U`) và cán (`G5`), giày và quần áo điền size.
6. Sang **Kho hàng** nhập số lượng.

![Sửa sản phẩm](images/qt-san-pham.jpg)

> Sản phẩm chưa có phiên bản hoặc chưa nhập kho thì khách không mua được. Trọng lượng và cán phải viết đúng dạng `4U`, `G5` để bộ lọc nhận ra.

**Ngừng bán:** bỏ chọn **Đang bán** rồi lưu. Đơn cũ không bị ảnh hưởng.

**Danh mục và giá cước:** ở cuối trang **Sản phẩm**. Danh mục mới tự có trang riêng và hiện trên menu.

## Khuyến mãi
![Tạo mã giảm giá](images/qt-khuyen-mai.jpg)

**Mã giảm giá:** bấm **Tạo mã mới**.
- **Loại** là số tiền hoặc phần trăm. Với phần trăm, nên điền **Giảm tối đa**.
- Điền `0` ở **Giảm tối đa** hoặc **Số lượt** nghĩa là không giới hạn.
- Mã đã tạo không sửa được. Tạo sai thì bấm **Tắt** và tạo mã khác.

**Flash sale:** bấm **Tạo flash sale**, chọn sản phẩm, giá và thời gian. Sản phẩm tự hiện ở trang chủ trong thời gian đó, hết giờ giá trở lại như cũ. Bấm **Xóa** để dừng sớm.

Khách dùng được mã giảm giá cho cả hàng flash sale, nên hãy tính cả hai khi đặt giá.

## Lịch căng vợt và tư vấn
![Lịch căng vợt](images/qt-lich-hen.jpg)

1. Lịch mới: bấm **Nhận lịch** hoặc **Từ chối**. Cần đổi giờ thì chọn giờ mới và bấm **Đổi giờ**.
2. **Gọi báo khách**, vì web chưa tự nhắn tin.
3. Khách mang vợt tới: bấm **Đã nhận vợt**, rồi **Bắt đầu đan**, rồi **Đan xong**.

Web không giới hạn số lịch trong một khung giờ, nên hãy kiểm tra trước khi nhận.

**Yêu cầu tư vấn** nằm cuối trang, gồm cả lời nhắn từ trang Liên hệ. Gọi xong bấm **Đã gọi**.

## Báo cáo
Chọn 7, 30 hoặc 90 ngày. Rê chuột vào cột để xem số tiền từng ngày, hoặc mở **Xem dạng bảng**.

![Báo cáo doanh thu](images/qt-bao-cao.jpg)

- **Doanh thu** tính theo ngày thu tiền, gồm phí giao hàng, không gồm đơn hủy. Đơn COD chỉ được tính khi bạn bấm hoàn thành.
- **Đã hoàn tiền** chưa trừ vào doanh thu. Doanh thu còn lại bằng doanh thu trừ số này.

## Tài khoản nhân viên
Mở terminal trong thư mục `web` rồi chạy lệnh dưới. Mật khẩu mới hiện trên màn hình một lần.

```
npm.cmd run tai-khoan -- email@cua-ban.vn staff
```

| Muốn | Thay `staff` bằng |
|---|---|
| Tạo nhân viên, hoặc đặt lại mật khẩu nhân viên | `staff` |
| Tạo quản trị viên, hoặc đặt lại mật khẩu quản trị viên | `admin` |
| Thu quyền khi nhân viên nghỉ việc | `customer` |

Mỗi người nên có tài khoản riêng. Đổi mật khẩu ở **Tài khoản → Đổi mật khẩu**.

## Xử lý tình huống
| Tình huống | Cách làm |
|---|---|
| Khách đã chuyển tiền nhưng đơn tự hủy | Kiểm tra tiền đã vào. Đơn hủy không mở lại được, hãy hoàn tiền hoặc tạo đơn mới với khách |
| Khách chuyển thiếu tiền | Chưa bấm xác nhận. Gọi khách chuyển thêm |
| Khách báo sai địa chỉ | Web chưa sửa được địa chỉ của đơn. Ghi lại và dùng địa chỉ đúng khi tạo vận đơn |
| Không giao được đơn | Kiểm tra **Đan cước**, còn vợt chưa đan xong |
| Đơn vị vận chuyển trả hàng về | Hủy đơn với lý do "Giao không thành công", hàng tự về kho |
| Khách mất liên kết đơn | Tìm đơn bằng số điện thoại và đọc trạng thái cho khách |
| Web không mở được | Bấm đúp `chay-web.bat`, hoặc xem phần sự cố trong [trien-khai.md](trien-khai.md) |
