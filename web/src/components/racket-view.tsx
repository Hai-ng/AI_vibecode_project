"use client";
import dynamic from "next/dynamic";
import { Component, useState } from "react";
import type { RacketProps } from "./racket-3d";

const None = () => null;
const webgl = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
// Chỉ tải three.js khi trình duyệt vẽ được 3D
const Racket3D = dynamic<RacketProps>(async () => (webgl() ? (await import("./racket-3d")).default : None), { ssr: false });
class Guard extends Component<{ onFail: () => void; children: React.ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.bad ? null : this.props.children; }
}
/** Vợt 3D xoay được. Tranh SVG hiện trước và ở lại nếu máy không hỗ trợ 3D. */
export function RacketView({ svg, hint, ...p }: Omit<RacketProps, "onReady"> & { svg: string; hint?: string }) {
  const [ready, set] = useState(false);
  return (
    <div className={`racket ${ready ? "ready" : ""}`}>
      <div className="flat" dangerouslySetInnerHTML={{ __html: svg }} />
      <Guard onFail={() => set(false)}><Racket3D {...p} onReady={() => set(true)} /></Guard>
      {ready && hint && <p className="hint">{hint}</p>}
    </div>
  );
}
