import type { Metadata } from "next";
import Link from "next/link";
import { register } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Field, one, type SP } from "@/components/ui";

export const metadata: Metadata = { title: "Đăng ký" };
export default async function Register({ searchParams }: { searchParams: SP }) {
  return (
    <div className="wrap page auth"><h1>Đăng ký</h1>
      <ActionForm action={register} className="form one" hidden={{ tiep: one((await searchParams).tiep) }} submit="Tạo tài khoản"><Field label="Họ và tên" name="name" autoComplete="name" required /><Field label="Số điện thoại" name="phone" type="tel" autoComplete="tel" required /><Field label="Email" name="email" type="email" autoComplete="email" required /><Field label="Mật khẩu (ít nhất 8 ký tự)" name="password" type="password" minLength={8} autoComplete="new-password" required /></ActionForm>
      <p>Đã có tài khoản? <Link className="link" href="/dang-nhap">Đăng nhập</Link></p>
    </div>
  );
}
