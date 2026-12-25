import type { Metadata } from "next";
import Link from "next/link";
import { logout } from "@/actions/account";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tabs } from "@/components/nav";
import { requireStaff } from "@/lib/auth";
import { get } from "@/lib/db";

export const metadata: Metadata = { title: { default: "Quản trị", template: "%s | Quản trị Fox Shop" }, robots: { index: false } };
// Quyền truy cập được kiểm tra lại trong từng trang và từng action
// Mọi trang đọc cookie và cơ sở dữ liệu khi có yêu cầu, không dựng sẵn lúc build
export const dynamic = "force-dynamic";
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await requireStaff(), n = (sql: string) => get<{ n: number }>(`SELECT COUNT(*) n FROM ${sql}`)!.n, admin = u.role === "admin";
  const links: [string, string, number?][] = [
    ...(admin ? [["/quan-tri/bao-cao", "Báo cáo"] as [string, string]] : []),
    ["/quan-tri/don-hang", "Đơn hàng", n(admin ? "orders WHERE status IN('pending_confirm','pending_transfer')" : "orders WHERE status='pending_confirm'")],
    ["/quan-tri/dan-cuoc", "Đan cước", n("order_items i JOIN orders o ON o.id=i.order_id WHERE o.status='processing' AND i.string_status IN('waiting','doing')")],
    ["/quan-tri/kho", "Kho hàng", n("variants WHERE stock<=low_stock")],
    ...(admin ? [["/quan-tri/lich-hen", "Lịch căng vợt, tư vấn", n("bookings WHERE status='new'") + n("consults WHERE status='new'")], ["/quan-tri/san-pham", "Sản phẩm"], ["/quan-tri/khuyen-mai", "Khuyến mãi"]] as [string, string, number?][] : []),
  ];
  return (
    <>
      <header className="admintop"><div className="wrap"><b>Quản trị Fox Shop</b><div className="links"><ThemeToggle className="" /><span>{u.name} ({admin ? "Quản trị viên" : "Nhân viên"})</span><Link href="/">Xem trang bán hàng</Link><Link href="/tai-khoan">Tài khoản</Link><form action={logout}><button>Đăng xuất</button></form></div></div></header>
      <main className="wrap page withside admin"><Tabs links={links} label="Quản trị" /><div>{children}</div></main>
    </>
  );
}
