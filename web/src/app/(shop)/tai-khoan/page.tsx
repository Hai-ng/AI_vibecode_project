import type { Metadata } from "next";
import { changeAddress, changePassword, saveAddress, saveProfile } from "@/actions/account";
import { ActionForm } from "@/components/action-form";
import { Field } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { all } from "@/lib/db";

export const metadata: Metadata = { title: "Tài khoản" };
type A = { id: number; label: string; name: string; phone: string; address: string; is_default: number };
const Fields = ({ a }: { a?: A }) => <><Field label="Tên gợi nhớ" name="label" defaultValue={a?.label} placeholder="Nhà, công ty" required /><Field label="Người nhận" name="name" defaultValue={a?.name} required /><Field label="Số điện thoại" name="phone" type="tel" defaultValue={a?.phone} required /><Field full label="Địa chỉ" name="address" defaultValue={a?.address} required /></>;
export default async function Profile() {
  const u = await requireUser(), list = all<A>("SELECT * FROM addresses WHERE user_id=? ORDER BY is_default DESC,id", u.id);
  return (
    <div className="stack admin"><h1>Xin chào, {u.name}</h1>
      <section className="panel"><h2>Thông tin cá nhân</h2><p className="mut">{u.email}</p><ActionForm action={saveProfile} submit="Lưu"><Field label="Họ và tên" name="name" defaultValue={u.name} required /><Field label="Số điện thoại" name="phone" type="tel" defaultValue={u.phone} required /></ActionForm></section>
      <section className="panel"><h2>Sổ địa chỉ</h2>
        {list.map((a) => <details key={a.id}><summary>{a.label}: {a.address}{!!a.is_default && <span className="state done">Mặc định</span>}</summary>
          <ActionForm action={saveAddress} hidden={{ id: a.id }} submit="Lưu"><Fields a={a} /></ActionForm>
          <div className="acts">{!a.is_default && <ActionForm action={changeAddress} className="" hidden={{ id: a.id }} submit="Đặt làm mặc định" submitClass="link" />}<ActionForm action={changeAddress} className="" hidden={{ id: a.id, do: "xoa" }} submit="Xóa địa chỉ" submitClass="link" confirm="Xóa địa chỉ này?" /></div></details>)}
        <details open={!list.length}><summary>Thêm địa chỉ mới</summary><ActionForm action={saveAddress} reset submit="Thêm địa chỉ"><Fields /></ActionForm></details>
      </section>
      <section className="panel"><h2>Đổi mật khẩu</h2><ActionForm action={changePassword} reset submit="Đổi mật khẩu"><Field label="Mật khẩu hiện tại" name="old" type="password" autoComplete="current-password" required /><Field label="Mật khẩu mới (ít nhất 8 ký tự)" name="password" type="password" minLength={8} autoComplete="new-password" required /></ActionForm></section>
    </div>
  );
}
