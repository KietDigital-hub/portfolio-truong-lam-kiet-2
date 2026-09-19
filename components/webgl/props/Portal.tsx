"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BackSide, MeshBasicMaterial, MeshToonMaterial, TorusGeometry, type Group } from "three";
import { PALETTE } from "@/lib/chapters";
import { frame, useStory } from "@/lib/store";
import { createPortalMaterial, shared, toonGradient } from "../materials";
import type { Metrics } from "../metrics";
import { unitPlane } from "../ParallaxScene";

const CHAPTER = 3;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const damp = (from: number, to: number, lambda: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-lambda * dt));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const torus = new TorusGeometry(0.5, 0.07, 20, 72);

/**
 * Cánh cổng = NÚT "xem mình đã làm gì". Xoắn ốc mực-đỏ-giấy (shader) trong khung 3D cel-shaded
 * (MeshToonMaterial + đèn định hướng + viền mực bằng "inverted hull").
 *
 * Bấm vào: mở khung chi tiết (DOM) ở store; xoáy quay nhanh hơn khi khung đang mở.
 * Vì là nút nên cổng luôn "thở" nhẹ khi chưa ai chạm vào - gợi ý là bấm được (cùng mũi tên chỉ dẫn ở DOM).
 * Cổng vẫn là tâm của shader chuyển cảnh sang phần sau (khi cuộn), nhờ ghi vị trí màn hình vào frame.origins.
 */
export function Portal({ m }: { m: Metrics }) {
  const group = useRef<Group>(null);
  const frameGroup = useRef<Group>(null);
  const st = useRef({ hoverT: 0, hover: 0, open: 0 });

  const z = -3;
  const wide = m.aspect > 1.05;
  const px = m.px(wide ? 0.52 : 0.0, z);
  const py = m.py(wide ? -0.02 : -0.55, z);
  const size = (wide ? 0.33 : 0.5) * m.S * m.f(z);

  const disc = useMemo(() => createPortalMaterial(), []);
  const ring = useMemo(
    () =>
      new MeshToonMaterial({
        color: PALETTE.paper,
        gradientMap: toonGradient(),
        transparent: true,
        depthTest: true,
        depthWrite: true,
      }),
    []
  );
  const redRing = useMemo(
    () =>
      new MeshToonMaterial({
        color: PALETTE.red,
        gradientMap: toonGradient(),
        transparent: true,
        depthTest: true,
        depthWrite: true,
      }),
    []
  );
  const outline = useMemo(
    () =>
      new MeshBasicMaterial({
        color: PALETTE.ink,
        side: BackSide,
        transparent: true,
        depthTest: true,
        depthWrite: true,
      }),
    []
  );
  useEffect(
    () => () => {
      disc.dispose();
      ring.dispose();
      redRing.dispose();
      outline.dispose();
    },
    [disc, ring, redRing, outline]
  );

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const s = st.current;
    const r = frame.ranges[CHAPTER];
    const g = group.current;
    if (!r || !g) return;

    // cổng hiện rõ nhanh (người đọc cần thấy ngay là có thứ để bấm)
    const lp = clamp01((frame.scroll - r.start) / (r.end - r.start));
    const appear = 0.6 + 0.4 * smooth(0.02, 0.25, lp);

    const opening = useStory.getState().expOpen;
    s.open = damp(s.open, opening ? 1 : 0, 3, dt);
    s.hover = damp(s.hover, s.hoverT, 8, dt);

    // "thở" khi rảnh: gợi ý đây là nút bấm
    const t = shared.uTime.value;
    const breathe = opening ? 0 : (1 - s.hover) * 0.035 * Math.sin(t * 2.8);

    g.scale.setScalar(appear * (1 + s.hover * 0.07 + breathe) * (1 + s.open * 0.15));
    g.position.set(px, py, z);

    disc.uniforms.uOpen.value = s.open;
    disc.uniforms.uHover.value = s.hover;

    // khung 3D nghiêng theo con trỏ => thấy rõ ánh sáng toon lướt qua
    const fg = frameGroup.current;
    if (fg) {
      fg.rotation.x = damp(fg.rotation.x, -frame.pointer.y * 0.5 + Math.sin(t * 0.8) * 0.12, 4, dt);
      fg.rotation.y = damp(fg.rotation.y, frame.pointer.x * 0.6 + Math.cos(t * 0.6) * 0.1, 4, dt);
      fg.rotation.z += dt * (0.25 + s.open * 2);
    }

    // tâm chuyển cảnh = vị trí màn hình của cổng
    frame.origins[CHAPTER] = [(m.sx(px, z) + 1) / 2, (m.sy(py, z) + 1) / 2];
  });

  const interactive = () => useStory.getState().chapter === CHAPTER;

  return (
    <group ref={group} position={[px, py, z]}>
      <mesh
        geometry={unitPlane}
        material={disc}
        scale={[size, size, 1]}
        renderOrder={40}
        frustumCulled={false}
        onPointerOver={() => {
          if (!interactive()) return;
          st.current.hoverT = 1;
          document.documentElement.dataset.cursor = "pointer";
        }}
        onPointerOut={() => {
          st.current.hoverT = 0;
          document.documentElement.dataset.cursor = "";
        }}
        onClick={(e) => {
          if (!interactive()) return;
          e.stopPropagation();
          useStory.getState().openExperience();
        }}
      />
      {/* khung 3D: vành giấy + vành đỏ mảnh + viền mực (mặt sau phóng nhẹ) */}
      <group ref={frameGroup} scale={size * 1.02}>
        <mesh geometry={torus} material={ring} renderOrder={41} />
        <mesh geometry={torus} material={outline} scale={1.09} renderOrder={40.5} />
        <mesh geometry={torus} material={redRing} scale={0.84} renderOrder={41.2} />
      </group>
    </group>
  );
}
