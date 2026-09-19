"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { Art } from "@/lib/art";
import { frame, useStory } from "@/lib/store";
import { createLayerMaterial, shared } from "../materials";
import type { Metrics } from "../metrics";
import { unitPlane } from "../ParallaxScene";

const CHAPTER = 2;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutBack = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

type Slot = { x: number; y: number; z: number; rot: number; size: number };

/**
 * Các công cụ xếp LƯỚI để luôn thấy đủ, không cái nào bị cắt hay che:
 *  - màn ngang: 4 + 4 + 2 (chừa bên trái cho tiêu đề)
 *  - màn dọc:   3 + 3 + 3 + 1
 * Mỗi hàng được căn giữa; kích thước sticker suy ra từ ô lưới nhỏ nhất để không chồng nhau.
 */
function buildSlots(m: Metrics, count: number): Slot[] {
  const wide = m.aspect > 1.05;
  const layout = wide
    ? { rows: [4, 4, 2], cx: 0.42, cy: -0.02, gx: 0.24, gy: 0.52 }
    : { rows: [3, 3, 3, 1], cx: 0, cy: -0.34, gx: 0.62, gy: 0.31 };

  // ô lưới tính bằng đơn vị thế giới tại z = 0
  const cell = Math.min(layout.gx * (m.W / 2), layout.gy * (m.H / 2));
  const depth = [-1.5, 0, -0.75, 0.75];

  const slots: Slot[] = [];
  let k = 0;
  layout.rows.forEach((n, r) => {
    for (let c = 0; c < n && k < count; c++, k++) {
      const sx = layout.cx + (c - (n - 1) / 2) * layout.gx;
      const sy = layout.cy + ((layout.rows.length - 1) / 2 - r) * layout.gy;
      const z = depth[k % depth.length];
      slots.push({
        x: m.px(sx, z),
        y: m.py(sy, z),
        z,
        rot: Math.sin(k * 3.1) * 0.12,
        size: cell * 0.96 * m.f(z),
      });
    }
  });
  return slots;
}

/**
 * Bãi công cụ AI: mỗi công cụ là một nhãn dán.
 *
 *  - Hiện lần lượt (bật nảy) trong ~40% đầu phần này, sau đó ở yên đủ cả 10 cái.
 *  - Né con trỏ nhẹ (lực bình phương, có quán tính) và nghiêng theo con trỏ.
 *  - Bấm vào để lật 360°.
 */
export function StickerField({ art, m }: { art: Art; m: Metrics }) {
  const n = art.stickerKeys.length;
  const slots = useMemo(() => buildSlots(m, n), [m, n]);

  const mats = useMemo(
    () =>
      art.stickerKeys.map((key, k) =>
        createLayerMaterial(art.tex[key], art.aspect[key], { boil: 0.0018, seed: k * 3.3 })
      ),
    [art]
  );
  useEffect(() => () => mats.forEach((mt) => mt.dispose()), [mats]);

  const groups = useRef<(Group | null)[]>([]);
  const spins = useRef<number[]>([]);
  const offs = useRef<{ x: number; y: number }[]>([]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const r = frame.ranges[CHAPTER];
    if (!r) return;
    const lp = clamp01((frame.scroll - r.start) / (r.end - r.start));
    const t = shared.uTime.value;
    const active = useStory.getState().chapter === CHAPTER;
    const ptr = frame.pointer;
    const k1 = 1 - Math.exp(-7 * dt);

    slots.forEach((slot, k) => {
      const g = groups.current[k];
      if (!g) return;
      const off = (offs.current[k] ??= { x: 0, y: 0 });

      const f = m.f(slot.z);
      const px = ptr.x * (m.W / 2) * f;
      const py = ptr.y * (m.H / 2) * f;

      // lực đẩy khỏi con trỏ (nhẹ, chỉ ~28% cỡ sticker để không rời khỏi màn hình)
      let tx = 0;
      let ty = 0;
      if (active) {
        const dx = slot.x - px;
        const dy = slot.y - py;
        const d = Math.hypot(dx, dy) || 0.0001;
        const R = slot.size * 1.1;
        if (d < R) {
          const push = Math.pow(1 - d / R, 2) * slot.size * 0.28;
          tx = (dx / d) * push;
          ty = (dy / d) * push;
        }
      }
      off.x += (tx - off.x) * k1;
      off.y += (ty - off.y) * k1;

      // xuất hiện: bật nảy lần lượt; sticker cuối hiện đủ khi lp ≈ 0.38
      const enter = clamp01(lp * 14 - k * 0.5 + 0.3);
      const pop = 0.55 + 0.45 * easeOutBack(enter);

      g.position.set(
        slot.x + off.x + Math.sin(t * 0.5 + k) * 0.03,
        slot.y + off.y + Math.sin(t * 0.7 + k * 1.3) * 0.05,
        slot.z
      );
      g.scale.setScalar(pop);

      // lật khi bị bấm
      const spin = spins.current[k] ?? 0;
      if (spin > 0) spins.current[k] = Math.max(0, spin - dt * 1.3);
      // easeOutCubic trên phần đã quay (1 - spin); hết lượt thì về 0 (trùng hướng 2π)
      const spinAngle = spin > 0 ? (1 - Math.pow(spin, 3)) * Math.PI * 2 : 0;

      g.rotation.x = -ptr.y * 0.25 * (active ? 1 : 0.3);
      g.rotation.y = ptr.x * 0.3 * (active ? 1 : 0.3) + spinAngle;
      g.rotation.z = slot.rot + Math.sin(t * 0.6 + k * 2) * 0.03;
    });
  });

  return (
    <>
      {slots.map((slot, k) => (
        <group
          key={art.stickerKeys[k]}
          ref={(g) => {
            groups.current[k] = g;
          }}
          position={[slot.x, slot.y, slot.z]}
        >
          <mesh
            geometry={unitPlane}
            material={mats[k]}
            scale={[slot.size, slot.size, 1]}
            renderOrder={20 + k}
            frustumCulled={false}
            onPointerOver={() => {
              if (useStory.getState().chapter === CHAPTER) document.documentElement.dataset.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.documentElement.dataset.cursor = "";
            }}
            onClick={(e) => {
              if (useStory.getState().chapter !== CHAPTER) return;
              e.stopPropagation();
              spins.current[k] = 1;
            }}
          />
        </group>
      ))}
    </>
  );
}
