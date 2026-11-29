"use client";
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const M = THREE.MathUtils;
// radius, thickness, distance from centre, colour
const PLATES: [number, number, number, string][] = [
  [1.35, 0.3, 2.35, "#d7262b"], [1.35, 0.26, 2.65, "#1f5fd1"], [1.18, 0.23, 2.92, "#f2c200"],
  [0.98, 0.2, 3.15, "#1f9d4c"], [0.76, 0.17, 3.36, "#e8e8e3"],
];

// one pose per section: [x, y, scale, tilt, turn, roll]
const WIDE = [
  [0, -0.12, 1.05, 0.1, 0.45, 0.06],
  [0.31, 0, 0.66, 0.2, -0.5, 1.2],
  [-0.31, 0, 0.66, -0.15, 0.6, 1.95],
  [0.31, 0, 0.66, 0.25, -0.65, 1.25],
  [-0.31, 0, 0.66, -0.2, 0.55, 1.9],
  [0.31, 0, 0.66, 0.1, -0.5, 1.3],
  [-0.24, 0.02, 0.62, 0.15, 6.7, 3.14],
];
const TALL = WIDE.map((_, i) => [0, i === 0 ? -0.04 : 0, i === 0 ? 1.1 : 0.9, 0.1, i % 2 ? -0.5 : 0.5, 0.75 + i * 0.1]);

function stage() {
  const list = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
  const tops = list.map((el, i) => el.getBoundingClientRect().top + scrollY - (i ? innerHeight * 0.3 : 0));
  let i = 0;
  while (i < tops.length - 1 && scrollY >= tops[i + 1]) i++;
  if (i >= tops.length - 1) return i;
  return i + M.clamp((scrollY - tops[i]) / (tops[i + 1] - tops[i]), 0, 1);
}

const Steel = () => <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.28} />;

function Rod({ radius, length, x = 0 }: { radius: number; length: number; x?: number }) {
  return (
    <mesh position-x={x} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[radius, radius, length, 48]} /><Steel />
    </mesh>
  );
}

function Bar({ onCount }: { onCount: (n: number) => void }) {
  const group = useRef<THREE.Group>(null);
  const plates = useRef<(THREE.Group | null)[]>([]);
  const fly = useRef(PLATES.map(() => 0));
  const smooth = useRef(0);
  const last = useRef(0);
  const hit = useRef(9);
  const { width, height } = useThree((s) => s.viewport);
  const size = useThree((s) => s.size);
  const wide = width > height;

  useEffect(() => () => { document.documentElement.removeAttribute("data-footer"); }, []);

  useFrame((state, dt) => {
    const { pointer, clock, gl } = state;
    const g = group.current;
    if (!g) return;
    const s = (smooth.current = M.damp(smooth.current, stage(), 4, dt));
    const keys = wide ? WIDE : TALL;
    const i = Math.min(Math.floor(s), keys.length - 2);
    const t = M.smoothstep(s - i, 0, 1);
    const [x, y, scale, tilt, turn, roll] = keys[i].map((v, k) => M.lerp(v, keys[i + 1][k], t));

    const target = Math.min(5, 1 + Math.floor(s + 0.35));
    if (target !== last.current) {
      if (target > last.current) hit.current = -0.35;
      last.current = target;
      onCount(target);
    }
    plates.current.forEach((plate, k) => {
      if (!plate) return;
      const n = Math.floor(k / 2), side = k % 2 ? 1 : -1;
      if (side > 0) fly.current[n] = M.damp(fly.current[n], n < target ? 1 : 0, 6, dt);
      const e = fly.current[n];
      plate.visible = e > 0.02;
      plate.position.x = side * (PLATES[n][2] + (1 - e) * 7);
      plate.rotation.x = (1 - e) * 5 * side;
    });

    // fade behind text on upright screens
    gl.domElement.style.opacity = String(wide ? 1 : M.lerp(1, 0.35, M.smoothstep(s, 0.15, 0.9)));

    // move away with the footer
    const footer = document.querySelector("footer");
    const covered = footer ? Math.max(0, size.height - footer.getBoundingClientRect().top) : 0;
    document.documentElement.toggleAttribute("data-footer", covered > 40);

    hit.current += dt;
    const shake = hit.current > 0 ? Math.exp(-hit.current * 7) * Math.sin(hit.current * 50) : 0;
    const lift = M.smoothstep(s, 5.4, 6);
    const base = wide ? Math.min(1.1, width / 9.5) : Math.min(1, width / 5.8);
    const bounce = lift * 0.5 * Math.abs(Math.sin(clock.elapsedTime * 1.5)) + Math.sin(clock.elapsedTime) * 0.06;

    g.position.set(x * width, y * height + bounce + shake * 0.1 + (covered / size.height) * height, 0);
    g.scale.setScalar(base * scale);
    g.rotation.set(tilt - pointer.y * 0.08, turn + pointer.x * 0.15 + Math.sin(clock.elapsedTime * 0.5) * 0.08, roll + shake * 0.03);
  });

  return (
    <group ref={group}>
      <Rod radius={0.09} length={4.4} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Rod radius={0.22} length={0.14} x={side * 2.12} />
          <Rod radius={0.15} length={2} x={side * 3.2} />
        </group>
      ))}
      {PLATES.flatMap(([r, w, , color], i) =>
        [0, 1].map((s) => (
          <group key={`${i}-${s}`} ref={(el) => { plates.current[i * 2 + s] = el; }}>
            <group rotation-z={Math.PI / 2}>
              <mesh>
                <cylinderGeometry args={[r, r, w, 72]} />
                <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
              </mesh>
              <mesh><cylinderGeometry args={[r * 0.32, r * 0.32, w + 0.04, 48]} /><Steel /></mesh>
              {[-1, 1].map((face) => (
                <mesh key={face} position-y={face * (w / 2)} rotation-x={Math.PI / 2}>
                  <torusGeometry args={[r * 0.84, 0.035, 16, 72]} /><meshStandardMaterial color="#111" roughness={0.5} />
                </mesh>
              ))}
            </group>
          </group>
        ))
      )}
    </group>
  );
}

export default function Barbell({ onCount }: { onCount: (n: number) => void }) {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 40 }} dpr={[1, 1.5]} eventSource={document.body} eventPrefix="client">
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 5]} intensity={2} />
      <Bar onCount={onCount} />
      <Sparkles count={60} scale={[12, 7, 3]} size={2} speed={0.4} color="#d4ff00" />
      <Environment resolution={256}>
        <Lightformer position={[0, 4, 3]} scale={[8, 2, 1]} intensity={3} />
        <Lightformer position={[-5, 0, 2]} scale={[1, 6, 1]} intensity={3} color="#d4ff00" />
        <Lightformer position={[5, 0, 2]} scale={[1, 6, 1]} intensity={2} />
      </Environment>
    </Canvas>
  );
}