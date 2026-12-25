"use client";
import { useState } from "react";
import { checkout } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { SHIPPING } from "@/lib/content";
import { vnd } from "@/lib/format";

type Addr = { id: number; label: string; name: string; phone: string; address: string };
export function CheckoutForm({ user, addresses, methods, subtotal, discount, children }: { user: { name: string; phone: string; email: string } | null; addresses: Addr[]; methods: { id: string; name: string }[]; subtotal: number; discount: number; children: React.ReactNode }) {
  const first = addresses[0], [to, setTo] = useState({ name: first?.name ?? user?.name ?? "", phone: first?.phone ?? user?.phone ?? "", address: first?.address ?? "" });
  const [ship, setShip] = useState<keyof typeof SHIPPING>("ghn"), fee = SHIPPING[ship].fee;
  const bind = (k: keyof typeof to) => ({ name: k, value: to[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setTo({ ...to, [k]: e.target.value }), required: true });
  return (
    <ActionForm action={checkout} className="split" hidden={{ seen: subtotal - discount }}>
      <div className="stack">
        <section className="panel"><h2>Giao hàng</h2>
          {addresses.length > 0 && <label>Sổ địa chỉ<select onChange={(e) => { const a = addresses.find((x) => x.id === Number(e.target.value)); if (a) setTo({ name: a.name, phone: a.phone, address: a.address }); }}>{addresses.map((a) => <option key={a.id} value={a.id}>{a.label}: {a.address}</option>)}</select></label>}
          <div className="form">
            <label>Họ và tên<input {...bind("name")} autoComplete="name" /></label>
            <label>Số điện thoại<input {...bind("phone")} type="tel" autoComplete="tel" /></label>
            <label className="full">Email nhận xác nhận đơn<input name="email" type="email" defaultValue={user?.email} autoComplete="email" required /></label>
            <label className="full">Địa chỉ<input {...bind("address")} autoComplete="street-address" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" /></label>
            <label className="full">Ghi chú (không bắt buộc)<input name="note" /></label>
          </div>
        </section>
        <section className="panel"><h2>Vận chuyển</h2><div className="opts col">{Object.entries(SHIPPING).map(([id, s]) => <label key={id}><input type="radio" name="ship" value={id} checked={ship === id} onChange={() => setShip(id as typeof ship)} /><span>{s.name}<b>{vnd(s.fee)}</b></span></label>)}</div></section>
        <section className="panel"><h2>Thanh toán</h2><div className="opts col">{methods.map((m, i) => <label key={m.id}><input type="radio" name="pay" value={m.id} defaultChecked={!i} /><span>{m.name}</span></label>)}</div><p className="mut">Đơn trả trước được giữ hàng 30 phút.</p></section>
      </div>
      <aside className="panel sum">{children}
        <dl><dt>Tạm tính</dt><dd>{vnd(subtotal)}</dd>{discount > 0 && <><dt>Giảm giá</dt><dd>-{vnd(discount)}</dd></>}<dt>Phí giao hàng</dt><dd>{vnd(fee)}</dd><dt className="tot">Tổng cộng</dt><dd className="tot">{vnd(subtotal - discount + fee)}</dd></dl>
        <button className="btn wide">Xác nhận đặt hàng</button>
      </aside>
    </ActionForm>
  );
}
