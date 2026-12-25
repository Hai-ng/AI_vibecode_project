import type { Metadata } from "next";
import { resetPassword } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Field, one, type SP } from "@/components/ui";

export const metadata: Metadata = { title: "Đặt lại mật khẩu", robots: { index: false }, referrer: "no-referrer" };
export default async function Reset({ searchParams }: { searchParams: SP }) {
  return <div className="wrap page auth"><h1>Đặt lại mật khẩu</h1><ActionForm action={resetPassword} className="form one" hidden={{ ma: one((await searchParams).ma) }} submit="Lưu mật khẩu mới"><Field label="Mật khẩu mới (ít nhất 8 ký tự)" name="password" type="password" minLength={8} autoComplete="new-password" required /></ActionForm></div>;
}
