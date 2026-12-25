import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Field, one, type SP } from "@/components/ui";

export const metadata: Metadata = { title: "Đăng nhập" };
export default async function Login({ searchParams }: { searchParams: SP }) {
  const s = await searchParams, to = one(s.tiep), q = to ? `?tiep=${encodeURIComponent(to)}` : "";
  return (
    <div className="wrap page auth"><h1>Đăng nhập</h1>{s.doi && <p className="msg good">Đã đổi mật khẩu. Vui lòng đăng nhập lại.</p>}
      <ActionForm action={login} className="form one" hidden={{ tiep: to }} submit="Đăng nhập"><Field label="Email" name="email" type="email" autoComplete="email" required /><Field label="Mật khẩu" name="password" type="password" autoComplete="current-password" required /></ActionForm>
      <p><Link className="link" href="/quen-mat-khau">Quên mật khẩu</Link></p><p>Chưa có tài khoản? <Link className="link" href={`/dang-ky${q}`}>Đăng ký</Link></p>
    </div>
  );
}
