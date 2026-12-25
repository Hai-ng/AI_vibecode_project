// Nội dung cố định của trang. Giá, sản phẩm, đơn hàng nằm trong cơ sở dữ liệu.
export const STATUS = { pending_payment: "Chờ thanh toán", pending_transfer: "Chờ xác nhận chuyển khoản", pending_confirm: "Chờ xác nhận", processing: "Đang xử lý", shipping: "Đang giao", completed: "Hoàn thành", cancelled: "Đã hủy" } as const;
export const SHIPPING = { ghn: { name: "GHN", fee: 30000 }, ghtk: { name: "GHTK", fee: 28000 } } as const; // phí cố định, chưa nối API hãng vận chuyển
export const PAY: Record<string, string> = { cod: "Trả tiền khi nhận hàng", transfer: "Chuyển khoản", vnpay: "VNPay", momo: "MoMo" };
export const STRINGING = { waiting: "Chờ đan", doing: "Đang đan", done: "Đã đan xong" } as const;
export const RETURNS = { requested: "Chờ duyệt", approved: "Đã duyệt, chờ nhận hàng", rejected: "Từ chối", done: "Đã nhận hàng trả" } as const;
export const BOOKING = { new: "Mới", accepted: "Đã nhận lịch", waiting: "Chờ đan", doing: "Đang đan", done: "Đã xong", rejected: "Từ chối" } as const;
export const WEIGHTS = ["3U", "4U", "5U"] as const, GRIPS = ["G5", "G6"] as const;
export const BALANCES = ["Nặng đầu", "Cân bằng", "Nhẹ đầu"] as const, STIFFNESS = ["Dẻo", "Trung bình", "Cứng"] as const;
export const LEVELS = ["Mới chơi", "Trung bình", "Khá, giỏi"] as const, STYLES = ["Tấn công", "Toàn diện", "Phòng thủ, phản tạt"] as const;
export const HOURS = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"] as const;
export const HOTLINE = "0900 555 001";

export const STORES = [
  {
    "city": "Hà Nội",
    "name": "Fox Shop Đống Đa",
    "address": "12 Đường Mẫu, quận Đống Đa",
    "phone": "0900 555 011"
  },
  {
    "city": "Hà Nội",
    "name": "Fox Shop Long Biên",
    "address": "34 Đường Mẫu, quận Long Biên",
    "phone": "0900 555 012"
  },
  {
    "city": "Hà Nội",
    "name": "Fox Shop Tây Hồ",
    "address": "56 Đường Mẫu, quận Tây Hồ",
    "phone": "0900 555 013"
  },
  {
    "city": "TP.HCM",
    "name": "Fox Shop Tân Phú",
    "address": "78 Đường Mẫu, quận Tân Phú",
    "phone": "0900 555 021"
  },
  {
    "city": "TP.HCM",
    "name": "Fox Shop Tân Bình",
    "address": "90 Đường Mẫu, quận Tân Bình",
    "phone": "0900 555 022"
  },
  {
    "city": "TP.HCM",
    "name": "Fox Shop Bình Thạnh",
    "address": "21 Đường Mẫu, quận Bình Thạnh",
    "phone": "0900 555 023"
  }
];
export const NEWS = [
  {
    "slug": "3u-4u-hay-5u-chon-trong-luong-vot-the-nao",
    "tag": "Chọn vợt",
    "art": "racket",
    "bg": "#ffe9da",
    "a": "#c2410c",
    "b": "#16233f",
    "title": "3U, 4U hay 5U: chọn trọng lượng vợt thế nào?",
    "lead": "Con số trước chữ U càng lớn, vợt càng nhẹ.",
    "body": "Theo cách ghi phổ biến, vợt 3U nặng khoảng 85 đến 89 g, 4U khoảng 80 đến 84 g và 5U khoảng 75 đến 79 g. Người mới hoặc hay đánh đôi thường dễ làm quen với 4U và 5U vì xoay trở nhanh. 3U cho cú đập đầm hơn nhưng đòi hỏi cổ tay và vai khỏe hơn. Hãy xét cả điểm cân bằng: vợt nặng đầu luôn cho cảm giác nặng hơn con số trên cán."
  },
  {
    "slug": "nguoi-moi-nen-cang-cuoc-bao-nhieu-kg",
    "tag": "Đan cước",
    "art": "grip",
    "bg": "#e6ecf6",
    "a": "#f7853d",
    "b": "#22365e",
    "title": "Người mới nên căng cước bao nhiêu kg?",
    "lead": "Căng vừa phải giúp cầu đi sâu và đỡ đau tay.",
    "body": "Người mới thường hợp với mức khoảng 9 đến 10,5 kg. Ở mức này vùng đánh tốt rộng hơn và mặt vợt trợ lực nhiều hơn. Khi đã đánh trúng tâm đều, bạn có thể tăng dần từng nửa kg để có độ chính xác cao hơn. Đừng vượt mức tối đa in trên khung vợt."
  },
  {
    "slug": "vi-sao-khong-nen-danh-cau-bang-giay-chay-bo",
    "tag": "Chọn giày",
    "art": "shoe",
    "bg": "#dfe7f4",
    "a": "#22365e",
    "b": "#f26a1b",
    "title": "Vì sao không nên đánh cầu bằng giày chạy bộ?",
    "lead": "Cầu lông cần giày đứng vững khi đổi hướng ngang.",
    "body": "Giày chạy bộ được làm cho chuyển động thẳng, đế thường dày và cao. Cầu lông có nhiều bước ngang, bật và dừng gấp nên đế cao dễ làm lật cổ chân. Giày cầu lông có đế thấp hơn, thân ôm chắc hai bên và cao su bám sân trong nhà."
  }
];
export const POLICIES = [
  {
    "slug": "chinh-sach-bao-hanh",
    "title": "Chính sách bảo hành",
    "body": "Nội dung mẫu: nêu thời hạn bảo hành khung vợt, giày và điều kiện áp dụng."
  },
  {
    "slug": "doi-tra-hang",
    "title": "Đổi trả hàng",
    "body": "Nội dung mẫu: nêu số ngày đổi trả, tình trạng sản phẩm và cách gửi lại."
  },
  {
    "slug": "van-chuyen",
    "title": "Vận chuyển",
    "body": "Nội dung mẫu: nêu khu vực giao, thời gian và phí giao hàng."
  },
  {
    "slug": "thanh-toan",
    "title": "Thanh toán",
    "body": "Nội dung mẫu: nêu các hình thức chuyển khoản, thẻ và trả tiền khi nhận hàng."
  }
];
export const ART_NAMES = [["racket", "Vợt"], ["shoe", "Giày"], ["bag", "Balo"], ["shirt", "Áo"], ["shuttle", "Quả cầu"], ["grip", "Cuốn cán"]] as const;

type CategoryInfo = { short: string; color: string; a: string; b: string; headline: string; intro: string; needs: { title: string; text: string; query: string }[]; guide: { title: string; text: string }[]; faq: [string, string][]; news?: string };
/** Nội dung riêng của từng trang danh mục, khóa là mã danh mục. Danh mục mới tạo trong trang quản trị chưa có ở đây vẫn hiển thị được, chỉ thiếu phần hướng dẫn. */
export const CATEGORY: Record<string, CategoryInfo> = {
  vot: {
    short: "Vợt", color: "#22365e", a: "#ffffff", b: "#f7853d", headline: "Vợt cho mọi lối chơi", intro: "Nặng đầu để tấn công, nhẹ đầu để phản tạt nhanh. Chọn vợt, chọn cước và mức căng ngay khi đặt hàng.",
    needs: [
      { title: "Tấn công", text: "Nặng đầu, cú đập đầm", query: "canbang=Nặng đầu" },
      { title: "Toàn diện", text: "Cân bằng công và thủ", query: "canbang=Cân bằng" },
      { title: "Phản tạt, đánh đôi", text: "Nhẹ đầu, ra vợt nhanh", query: "canbang=Nhẹ đầu" },
    ],
    guide: [
      { title: "Trọng lượng (U)", text: "Số trước chữ U càng lớn, vợt càng nhẹ. 4U và 5U dễ xoay trở, hợp với người mới và đánh đôi. 3U đầm tay hơn nhưng cần cổ tay khỏe." },
      { title: "Điểm cân bằng", text: "Nặng đầu trợ lực cho cú đập. Nhẹ đầu giúp phòng thủ và phản tạt nhanh. Cân bằng là lựa chọn an toàn khi bạn chưa rõ lối chơi." },
      { title: "Độ cứng đũa", text: "Đũa dẻo trợ lực nhiều, hợp với lực tay vừa phải. Đũa cứng cho cảm giác chính xác nhưng đòi hỏi vung vợt nhanh." },
    ],
    faq: [["Người mới nên chọn vợt nào?", "Hãy bắt đầu với vợt 4U hoặc 5U, cân bằng hoặc hơi nhẹ đầu, đũa dẻo đến trung bình."], ["G5 và G6 khác nhau thế nào?", "Đó là chu vi cán. Số càng lớn, cán càng nhỏ, nên G6 nhỏ hơn G5. Nếu bạn quen quấn thêm cuốn cán, G6 thường vừa tay hơn."], ["Nên căng cước bao nhiêu kg?", "Người mới thường hợp với khoảng 9 đến 10,5 kg. Đừng vượt mức tối đa in trên khung vợt."]],
    news: "Chọn vợt",
  },
  giay: {
    short: "Giày", color: "#c2410c", a: "#ffffff", b: "#22365e", headline: "Giày bám sân, êm gối", intro: "Giày cầu lông có đế thấp và thân ôm chắc hai bên để bạn đứng vững khi đổi hướng.",
    needs: [
      { title: "Dưới 1,5 triệu", text: "Tập luyện hằng tuần", query: "den=1500000" },
      { title: "1,5 đến 2,5 triệu", text: "Chơi thường xuyên", query: "tu=1500000&den=2500000" },
      { title: "Trên 2,5 triệu", text: "Ưu tiên êm ái, ổn định", query: "tu=2500000" },
    ],
    guide: [
      { title: "Đo chân đúng cách", text: "Đo vào buổi chiều, khi chân đã giãn. Đứng thẳng trên giấy, đo từ gót tới ngón dài nhất, đo cả hai chân và lấy số lớn hơn." },
      { title: "Chừa khoảng trống", text: "Mang tất chơi cầu khi thử. Mũi giày nên còn trống khoảng nửa đến một centimet để ngón chân không chạm khi dừng gấp." },
      { title: "Giữ đế bám", text: "Chỉ mang giày trong sân. Bụi và mặt đường ngoài trời làm cao su chai và trơn nhanh hơn." },
    ],
    faq: [["Có dùng giày chạy bộ thay được không?", "Không nên. Đế giày chạy thường dày và cao, dễ làm lật cổ chân khi bước ngang."], ["Chân bè nên chọn thế nào?", "Hãy đến cửa hàng thử trực tiếp, vì độ rộng khác nhau theo hãng và từng mẫu. Bạn cũng có thể gửi yêu cầu tư vấn kèm số đo chân."]],
    news: "Chọn giày",
  },
  balo: {
    short: "Balo", color: "#48659a", a: "#ffffff", b: "#ffb27a", headline: "Balo đủ chỗ cho cả buổi tập", intro: "Từ balo gọn đi làm rồi ra sân, đến balo dáng đứng có ngăn để vợt.",
    needs: [
      { title: "Dưới 800.000đ", text: "Gọn nhẹ, dễ mua", query: "den=800000" },
      { title: "800.000đ đến 1 triệu", text: "Đủ ngăn cho buổi tập", query: "tu=800000&den=1000000" },
      { title: "Trên 1 triệu", text: "Rộng hơn, dáng cứng cáp", query: "tu=1000000" },
    ],
    guide: [
      { title: "Tính số vợt mang theo", text: "Đi tập hằng ngày thường chỉ cần chỗ cho một đến hai cây. Nếu hay thi đấu, hãy chọn loại có ngăn vợt riêng." },
      { title: "Tách đồ ướt", text: "Để giày và quần áo ướt ở ngăn hoặc túi riêng, tránh ẩm cho cốt vợt và cuốn cán." },
      { title: "Bảo quản vợt", text: "Đừng để balo có vợt trong cốp xe hoặc ngoài nắng. Nhiệt độ cao làm cước mất lực căng và ảnh hưởng khung." },
    ],
    faq: [["Balo có vừa vợt dài tiêu chuẩn không?", "Vợt cầu lông dài khoảng 67 cm, nên nhiều balo để cán vợt nhô ra ngoài. Hãy hỏi cửa hàng nếu bạn cần loại che kín cả cây."], ["Vệ sinh balo thế nào?", "Lau bằng khăn ẩm rồi phơi nơi thoáng mát. Xem nhãn sản phẩm trước khi giặt máy."]],
  },
  "quan-ao": {
    short: "Quần áo", color: "#48659a", a: "#ffffff", b: "#ffb27a", headline: "Mặc nhẹ, di chuyển thoải mái", intro: "Áo thi đấu và tập luyện bằng vải thể thao, thoáng và nhanh khô.",
    needs: [{ title: "Size M", text: "Xem mẫu còn size M", query: "size=M" }, { title: "Size L", text: "Xem mẫu còn size L", query: "size=L" }, { title: "Size XL", text: "Xem mẫu còn size XL", query: "size=XL" }],
    guide: [
      { title: "Chọn chất vải", text: "Vải tổng hợp nhẹ thoát mồ hôi nhanh hơn cotton. Cotton giữ nước nên nặng dần khi ra nhiều mồ hôi." },
      { title: "Chọn độ rộng", text: "Giơ tay cao và xoay vai khi thử. Áo không nên kéo căng ở vai hoặc nách." },
      { title: "Giặt đúng cách", text: "Giặt nước mát, lộn trái áo và hạn chế nước xả vải để vải giữ khả năng thấm hút." },
    ],
    faq: [["Tôi ở giữa hai size thì chọn size nào?", "Chọn size lớn hơn nếu bạn thích mặc thoải mái. Bạn nên thử tại cửa hàng vì phom mỗi hãng khác nhau."]],
  },
  "qua-cau": {
    short: "Quả cầu", color: "#22365e", a: "#ffffff", b: "#f7853d", headline: "Cầu bay ổn định, đánh đã tay", intro: "Quả cầu lông vũ theo ống 12 quả cho tập luyện và phong trào.",
    needs: [],
    guide: [
      { title: "Chọn tốc độ", text: "Số tốc độ càng lớn, cầu bay càng nhanh và xa. Trời nóng cầu bay nhanh nên dùng số nhỏ hơn, trời lạnh thì ngược lại." },
      { title: "Thử cầu", text: "Đứng ở vạch cuối sân, đánh một cú dưới tay hết lực. Cầu rơi gần vạch cuối bên kia là tốc độ phù hợp." },
      { title: "Bảo quản", text: "Lông vũ khô dễ gãy. Giữ ống cầu đậy kín, nơi mát, tránh nắng và tránh phòng quá khô." },
    ],
    faq: [["Cầu lông vũ và cầu nhựa khác nhau thế nào?", "Cầu lông vũ giảm tốc và rơi tự nhiên hơn, dùng trong thi đấu. Cầu nhựa bền và rẻ hơn, hợp để chơi vui ngoài trời."], ["Một ống có bao nhiêu quả?", "Các sản phẩm ghi ống 12 có 12 quả."]],
  },
  "phu-kien": {
    short: "Phụ kiện", color: "#c2410c", a: "#ffd3b3", b: "#22365e", headline: "Chi tiết nhỏ, cầm chắc hơn", intro: "Cuốn cán và phụ kiện nên thay định kỳ để tay cầm luôn bám và khô.",
    needs: [],
    guide: [
      { title: "Khi nào cần thay cuốn cán", text: "Thay khi mặt cuốn trơn, bong hoặc có mùi. Người ra nhiều mồ hôi tay cần thay thường xuyên hơn." },
      { title: "Dày hay mỏng", text: "Cuốn mỏng giữ cảm giác cạnh cán. Cuốn dày êm hơn nhưng làm cán to ra, nên tính tới chu vi cán G5 hay G6." },
      { title: "Quấn cho đều", text: "Bắt đầu từ đáy cán, kéo căng vừa phải và chồng mép khoảng vài milimet mỗi vòng." },
    ],
    faq: [["Mua vợt có được quấn cán không?", "Có. Khi đặt vợt trên trang, bạn chọn ô “Quấn cán miễn phí”."]],
    news: "Đan cước",
  },
};
export const HOTLINES = [["Tư vấn sản phẩm", "0900 555 001"], ["Bảo hành và CSKH", "0900 555 002"], ["Đan cước, sửa vợt", "0900 555 003"], ["Khách sỉ", "0900 555 004"]] as const;
/** Quy đổi tham khảo, mỗi hãng có bảng size riêng */
export const SHOE_SIZES = [["39", "24,5"], ["40", "25"], ["41", "26"], ["42", "26,5"], ["43", "27,5"]] as const;
