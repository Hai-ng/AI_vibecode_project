"use client";
import { BarChart3, CalendarClock, ClipboardList, Grid3x3, Heart, MapPin, Menu, Package, ShoppingBag, Star, Tag, User, Warehouse } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";

export function Nav({ links, account, children }: { links: (readonly [string, string])[]; account: readonly [string, string]; children: React.ReactNode }) {
  const path = usePathname(), [open, set] = useState(false);
  return (
    <>
      <div className="bar wrap"><button className="icon burger" aria-label="Menu" aria-controls="nav" aria-expanded={open} onClick={() => set(!open)}><Menu aria-hidden="true" /></button>{children}</div>
      <nav id="nav" className={open ? "open" : ""} aria-label="Menu chính" onClick={() => set(false)}>
        <div className="wrap">{links.map(([to, t]) => <Link key={to} href={to} className={path === to || (to !== "/" && path.startsWith(to + "/")) ? "on" : ""}>{t}</Link>)}<Link className="menu-account" href={account[0]}>{account[1]}</Link><ThemeToggle className="menu-theme" label /></div>
      </nav>
    </>
  );
}
const ICONS: Record<string, typeof Menu> = { "bao-cao": BarChart3, "dan-cuoc": Grid3x3, kho: Warehouse, "lich-hen": CalendarClock, "san-pham": Package, "khuyen-mai": Tag, "don-hang": ClipboardList, "yeu-thich": Heart, "danh-gia": Star, "dia-chi": MapPin, "tai-khoan": User };
const TabIcon = ({ to }: { to: string }) => { const I = ICONS[to.split("/").pop()!] ?? ShoppingBag; return <I aria-hidden="true" />; };
/** Menu tab của trang tài khoản và quản trị */
export function Tabs({ links, label }: { links: readonly (readonly [string, string, number?])[]; label: string }) {
  const path = usePathname();
  return <nav className="side" aria-label={label}>{links.map(([to, t, n]) => <Link key={to} href={to} aria-current={path === to || (to !== "/tai-khoan" && path.startsWith(to + "/")) ? "page" : undefined}><TabIcon to={to} />{t}{!!n && <i>{n}</i>}</Link>)}</nav>;
}
export const ErrorBox = ({ retry }: { retry: () => void }) => <main className="wrap band empty"><h1>Có lỗi xảy ra</h1><p>Trang chưa tải được. Vui lòng thử lại.</p><button className="btn" onClick={retry}>Thử lại</button></main>;
