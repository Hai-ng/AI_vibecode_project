import { logout } from "@/actions/account";
import { Tabs } from "@/components/nav";

const LINKS = [["/tai-khoan", "Hồ sơ, địa chỉ"], ["/tai-khoan/don-hang", "Đơn hàng"], ["/tai-khoan/yeu-thich", "Yêu thích"], ["/tai-khoan/danh-gia", "Đánh giá"]] as const;
// Quyền truy cập được kiểm tra trong từng trang bằng requireUser()
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <div className="wrap page withside"><div><Tabs links={LINKS} label="Tài khoản" /><form action={logout}><button className="link">Đăng xuất</button></form></div><div>{children}</div></div>;
}
