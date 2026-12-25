import type { Metadata } from "next";
import { forgot } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Field } from "@/components/ui";

export const metadata: Metadata = { title: "Quên mật khẩu" };
export default function Forgot() {
  return <div className="wrap page auth"><h1>Quên mật khẩu</h1><p>Nhập email của bạn để nhận liên kết đặt lại mật khẩu, có hiệu lực 30 phút.</p><ActionForm action={forgot} className="form one" submit="Gửi liên kết"><Field label="Email" name="email" type="email" autoComplete="email" required /></ActionForm></div>;
}
