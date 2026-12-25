"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Tỉ lệ theo vợt thật: 1 đơn vị = 100 mm, dài khoảng 675 mm
const A = 1.06, B = 1.4, N = 2.25;
const edge = (t: number, k = 1) => {
  const c = Math.cos(t), s = Math.sin(t);
  return new THREE.Vector3(Math.sign(c) * Math.abs(c) ** (2 / N) * A * k, Math.sign(s) * Math.abs(s) ** (2 / N) * B * k, 0);
};
const arc = (from: number, to: number, r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => edge(from + ((to - from) * i) / 48))), 96, r, 12);
const build = () => {
  const strings: THREE.BufferGeometry[] = [];
  const reach = (x: number, a: number, b: number) => b * (1 - Math.abs(x / a) ** N) ** (1 / N);
  for (let i = -10; i <= 10; i++) {
    const x = (i / 10.8) * A, y = (i / 10.8) * B;
    strings.push(new THREE.CylinderGeometry(0.01, 0.01, reach(x, A, B) * 2, 5).translate(x, 0, i % 2 ? 0.006 : -0.006));
    strings.push(new THREE.CylinderGeometry(0.01, 0.01, reach(y, B, A) * 2, 5).rotateZ(Math.PI / 2).translate(0, y, 0));
  }
  const turns = 13, wrap = new THREE.CatmullRomCurve3(Array.from({ length: turns * 10 + 1 }, (_, i) => new THREE.Vector3(Math.cos((i / 10) * Math.PI * 2) * 0.142, -3.62 - (i / (turns * 10)) * 1.62, Math.sin((i / 10) * Math.PI * 2) * 0.142)));
  return {
    frame: arc(0, Math.PI * 2, 0.074),
    accent: mergeGeometries([arc(-0.55, 0.62, 0.081), arc(Math.PI - 0.62, Math.PI + 0.55, 0.081), arc(1.3, 1.84, 0.081)]),
    strings: mergeGeometries(strings),
    wrap: new THREE.TubeGeometry(wrap, turns * 24, 0.012, 6),
  };
};
/** Sơn đổi màu dần khi khách chọn vợt khác */
function Paint({ color, metal = 0.25 }: { color: string; metal?: number }) {
  const ref = useRef<THREE.MeshPhysicalMaterial>(null), first = useRef(true), to = useMemo(() => new THREE.Color(color), [color]);
  useFrame((_, dt) => {
    ref.current?.color.lerp(to, first.current ? 1 : Math.min(1, dt * 6));
    first.current = false;
  });
  return <meshPhysicalMaterial ref={ref} metalness={metal} roughness={0.28} clearcoat={1} clearcoatRoughness={0.12} />;
}
type Turn = { x: number; y: number };
function Racket({ a, b, tilt, turn, still }: { a: string; b: string; tilt: number; turn: React.RefObject<Turn>; still: boolean }) {
  const g = useMemo(() => build(), []), spin = useRef<THREE.Group>(null);
  useEffect(() => () => Object.values(g).forEach((x) => x.dispose()), [g]);
  useFrame(({ clock }, dt) => {
    const s = spin.current;
    if (!s) return;
    const k = Math.min(1, dt * 7), idle = still ? 0 : Math.sin(clock.elapsedTime * 0.7) * 0.32;
    s.rotation.y += (turn.current.y + idle - s.rotation.y) * k;
    s.rotation.x += (turn.current.x - s.rotation.x) * k;
  });
  return (
    <group rotation={[0, 0, tilt]}><group ref={spin}><group position={[0, 1.95, 0]}>
      <mesh geometry={g.frame} scale={[1, 1, 1.25]}><Paint color={a} /></mesh>
      <mesh geometry={g.accent} scale={[1, 1, 1.25]}><Paint color={b} /></mesh>
      <mesh geometry={g.strings}><meshStandardMaterial color="#f7faf8" roughness={0.5} /></mesh>
      <mesh position={[0, -1.57, 0]}><cylinderGeometry args={[0.1, 0.042, 0.32, 20]} /><Paint color={b} /></mesh>
      <mesh position={[0, -2.45, 0]}><cylinderGeometry args={[0.036, 0.036, 1.6, 16]} /><Paint color={a} metal={0.45} /></mesh>
      <mesh position={[0, -3.38, 0]}><cylinderGeometry args={[0.045, 0.13, 0.36, 24]} /><Paint color={b} /></mesh>
      <mesh position={[0, -4.42, 0]}><cylinderGeometry args={[0.138, 0.138, 1.72, 8]} /><meshStandardMaterial color="#1c2029" roughness={0.9} /></mesh>
      <mesh geometry={g.wrap}><meshStandardMaterial color="#444b58" roughness={0.9} /></mesh>
      <mesh position={[0, -5.32, 0]}><cylinderGeometry args={[0.145, 0.17, 0.1, 8]} /><Paint color={a} /></mesh>
    </group></group></group>
  );
}
export type RacketProps = { a: string; b: string; tilt?: number; label: string; onReady?: () => void };
export default function Racket3D({ a, b, tilt = -0.5, label, onReady }: RacketProps) {
  const box = useRef<HTMLDivElement>(null), turn = useRef<Turn>({ x: 0.1, y: 0.55 }), drag = useRef<{ x: number; y: number } | null>(null);
  const [seen, setSeen] = useState(true), [still] = useState(() => matchMedia("(prefers-reduced-motion:reduce)").matches);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    if (box.current) o.observe(box.current);
    return () => o.disconnect();
  }, []);
  return (
    <div
      ref={box} className="stage" role="img" aria-label={label}
      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        turn.current = { y: turn.current.y + (e.clientX - d.x) * 0.012, x: Math.max(-0.7, Math.min(0.7, turn.current.x + (e.clientY - d.y) * 0.006)) };
        drag.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
    >
      <Canvas flat
        dpr={[1, 1.75]} frameloop={seen ? "always" : "never"} camera={{ position: [0, 0, 13.4], fov: 29 }} gl={{ antialias: true, alpha: true }}
        onCreated={({ gl, scene }) => {
          const pm = new THREE.PMREMGenerator(gl);
          scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
          scene.environmentIntensity = 0.6;
          pm.dispose();
          onReady?.();
        }}
      >
        <directionalLight position={[4, 6, 6]} intensity={1.5} />
        <Racket a={a} b={b} tilt={tilt} turn={turn} still={still} />
      </Canvas>
    </div>
  );
}
