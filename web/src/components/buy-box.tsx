"use client";
import { useState } from "react";
import { addToCart } from "@/actions/shop";
import { ActionForm } from "@/components/action-form";
import { kg, variantLabel, vnd } from "@/lib/format";
import type { Str, Variant } from "@/lib/shop";

const LEVELS = Array.from({ length: 9 }, (_, i) => 9 + i / 2);
export function BuyBox({ variants, strings, price, racket, tension }: { variants: Variant[]; strings: Str[]; price: number; racket: boolean; tension: number }) {
  const [vid, setV] = useState(variants.find((v) => v.stock)?.id ?? variants[0]?.id), [sid, setS] = useState(0), [qty, setQ] = useState(1);
  const v = variants.find((x) => x.id === vid), s = strings.find((x) => x.id === sid);
  if (!v) return <p className="msg bad">Sản phẩm chưa có phiên bản để bán.</p>;
  return (
    <ActionForm action={addToCart} className="buy" hidden={{ variant: v.id }}>
      {variants.length > 1 && (
        <fieldset><legend>{racket ? "Trọng lượng / chu vi cán" : "Phân loại"}</legend>
          <div className="opts">{variants.map((x) => <label key={x.id}><input type="radio" name="_v" checked={x.id === v.id} disabled={!x.stock} onChange={() => setV(x.id)} /><span>{variantLabel(x)}{!x.stock && " (hết)"}</span></label>)}</div>
        </fieldset>
      )}
      {racket && (
        <fieldset className="service"><legend>Dịch vụ đan cước</legend>
          <label>Loại cước<select name="string" value={sid} onChange={(e) => setS(Number(e.target.value))}><option value={0}>Không đan</option>{strings.map((x) => <option key={x.id} value={x.id}>{x.name} (+{vnd(x.price)})</option>)}</select></label>
          {s && <label>Mức căng<select name="tension" defaultValue={tension}>{LEVELS.map((n) => <option key={n} value={n}>{kg(n)}{n === tension && " (khuyến nghị)"}</option>)}</select></label>}
          <label className="check"><input type="checkbox" name="wrap" /> Quấn cán miễn phí</label>
          {s && <label className="check"><input type="checkbox" name="logo" /> Sơn logo lên mặt cước</label>}
        </fieldset>
      )}
      <div className="line"><label>Số lượng<input type="number" name="qty" min={1} max={Math.min(20, v.stock || 1)} value={qty || ""} onChange={(e) => setQ(Number(e.target.value))} required /></label>
        <p>Tạm tính<b className="big">{vnd((price + (s?.price ?? 0)) * qty)}</b><small>{v.stock ? `Còn ${v.stock} sản phẩm` : "Hết hàng"}</small></p></div>
      <div className="line"><button className="btn" disabled={!v.stock}>Thêm vào giỏ hàng</button><button className="btn dark" name="go" value="1" disabled={!v.stock}>Mua ngay</button></div>
    </ActionForm>
  );
}
