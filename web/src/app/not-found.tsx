import Link from "next/link";
export default function NotFound() {
  return <main className="wrap band empty"><h1>Không tìm thấy trang</h1><p>Địa chỉ không đúng hoặc nội dung đã được gỡ.</p><Link className="btn" href="/">Về trang chủ</Link></main>;
}
