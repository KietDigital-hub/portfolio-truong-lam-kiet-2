"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { BOTTLE_MOUTH_V } from "@/lib/art/draw";
import type { Art } from "@/lib/art";
import { frame, transitionWindow, useStory } from "@/lib/store";
import { createLayerMaterial, createStreamMaterial, shared } from "../materials";
import type { Metrics } from "../metrics";
import { unitPlane } from "../ParallaxScene";

const CHAPTER = 0;
/** góc nghiêng khi rót (rad) ~ 118° => miệng lọ chúc xuống */
const TILT_MAX = 2.05;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const damp = (from: number, to: number, lambda: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-lambda * dt));

const isActive = () => useStory.getState().chapter === CHAPTER;

/**
 * MICRO-MOMENT #1: kéo lọ mực để rót - mực tràn ra lật sang trang.
 *
 *  - Nắm lọ rồi kéo sang trái/xuống: lọ nghiêng theo tay (drag → tilt).
 *  - Nghiêng quá ~80% hoặc chỉ cần bấm: kích hoạt cổng "ink" trong store.
 *  - Khi cổng chạy: dòng mực rơi xuống (shader stream), vũng mực loang ở đáy, rồi store tự
 *    cuộn trang qua cửa sổ chuyển cảnh - shader "mực loang" bắt đầu đúng từ vũng mực này
 *    (ta ghi toạ độ vũng vào frame.origins để Compositor dùng làm tâm hiệu ứng).
 */
export function InkBottle({ art, m }: { art: Art; m: Metrics }) {
  const pivot = useRef<Group>(null);
  const stream = useRef<Mesh>(null);
  const puddle = useRef<Mesh>(null);
  const st = useRef({ tilt: 0, dragTilt: 0, dragging: false, sx: 0, sy: 0, moved: 0, grow: 0, pud: 0 });

  const z = 2;
  const f = m.f(z);
  const wide = m.aspect > 1.05;
  const bx = m.px(wide ? 0.68 : 0.6, z);
  const by = m.py(wide ? -0.44 : -0.5, z);
  const hBottle = (wide ? 0.36 : 0.26) * m.H * f;
  const wBottle = hBottle * art.aspect.inkBottle;
  const bottomY = m.py(-1.05, z);
  const streamW = wBottle * 0.36;

  const bottleMat = useMemo(
    () => createLayerMaterial(art.tex.inkBottle, art.aspect.inkBottle, { boil: 0.002, seed: 4 }),
    [art]
  );
  const streamMat = useMemo(() => createStreamMaterial(), []);
  const puddleMat = useMemo(
    () => createLayerMaterial(art.tex.splatA, art.aspect.splatA, { tint: "#0b0b0b", boil: 0.004, seed: 9 }),
    [art]
  );
  useEffect(
    () => () => {
      bottleMat.dispose();
      streamMat.dispose();
      puddleMat.dispose();
    },
    [bottleMat, streamMat, puddleMat]
  );

  // kéo bằng con trỏ: nghe ở window để tay rời khỏi lọ vẫn theo tiếp
  useEffect(() => {
    const begin = () => useStory.getState().triggerInk();
    const move = (e: PointerEvent) => {
      const s = st.current;
      if (!s.dragging) return;
      const dx = s.sx - e.clientX;
      const dy = e.clientY - s.sy;
      s.moved = Math.max(s.moved, Math.hypot(dx, dy));
      const span = Math.max(window.innerWidth * 0.18, 140);
      s.dragTilt = clamp01((dx + dy * 0.5) / span);
      if (s.dragTilt > 0.8) begin();
    };
    const up = () => {
      const s = st.current;
      if (!s.dragging) return;
      s.dragging = false;
      document.documentElement.dataset.cursor = "";
      if (s.moved < 8 || s.dragTilt > 0.55) begin(); // bấm nhẹ hoặc kéo đủ xa đều rót
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const s = st.current;
    const story = useStory.getState();
    const pouring = story.inkGate !== "idle";
    const t = shared.uTime.value;

    // cuộn ngược lại đầu truyện => đặt lọ đứng dậy để có thể rót lần nữa
    const r1 = frame.ranges[1];
    if (story.inkGate === "done" && r1 && frame.scroll < r1.start - transitionWindow(0) - 60) {
      story.resetInk();
    }

    // góc nghiêng: theo tay khi kéo, nghiêng tối đa khi đang rót, về 0 khi rảnh
    const target = pouring ? 1 : s.dragging ? s.dragTilt : 0;
    s.tilt = damp(s.tilt, target, 6, dt);

    const idle = !pouring && !s.dragging;
    const wobble = idle ? Math.sin(t * 2.2) * 0.05 * (1 - s.tilt) : 0;
    const bob = idle ? Math.sin(t * 1.3) * hBottle * 0.015 : 0;

    const p = pivot.current;
    if (!p) return;
    p.position.set(bx, by + bob, z);
    p.rotation.z = s.tilt * TILT_MAX + wobble;

    // miệng lọ trong toạ độ thế giới (xoay điểm (0, my) quanh tâm lọ)
    const my = (BOTTLE_MOUTH_V - 0.5) * hBottle;
    const mouthX = bx - Math.sin(p.rotation.z) * my;
    const mouthY = by + bob + Math.cos(p.rotation.z) * my;

    const pourNow = pouring && s.tilt > 0.72;
    s.grow = pourNow ? Math.min(1, s.grow + dt * 1.7) : Math.max(0, s.grow - dt * 3);
    s.pud = s.grow >= 1 ? Math.min(1, s.pud + dt * 0.9) : Math.max(0, s.pud - dt * 2.5);

    const sm = stream.current;
    if (sm) {
      sm.visible = s.grow > 0.001;
      const len = Math.max(mouthY - bottomY, 0.01);
      sm.position.set(mouthX, (mouthY + bottomY) / 2, z - 0.1);
      sm.scale.set(streamW, len, 1);
      streamMat.uniforms.uGrow.value = s.grow;
    }
    const pd = puddle.current;
    if (pd) {
      pd.visible = s.pud > 0.001;
      const e = 1 - Math.pow(1 - s.pud, 3);
      const size = wBottle * 2.2 * e;
      pd.position.set(mouthX, bottomY + size * 0.12, z - 0.2);
      pd.scale.set(size, size, 1);
    }

    // tâm hiệu ứng "mực loang" = vũng mực (uv, y hướng lên)
    frame.origins[CHAPTER] = [(m.sx(mouthX, z) + 1) / 2, 0.06];
  });

  return (
    <>
      <mesh ref={puddle} geometry={unitPlane} material={puddleMat} renderOrder={48} visible={false} frustumCulled={false} />
      <mesh ref={stream} geometry={unitPlane} material={streamMat} renderOrder={49} visible={false} frustumCulled={false} />
      <group ref={pivot}>
        <mesh
          geometry={unitPlane}
          material={bottleMat}
          scale={[wBottle, hBottle, 1]}
          renderOrder={50}
          frustumCulled={false}
          onPointerDown={(e) => {
            if (!isActive()) return;
            e.stopPropagation();
            const s = st.current;
            s.dragging = true;
            s.sx = e.clientX;
            s.sy = e.clientY;
            s.moved = 0;
            s.dragTilt = 0;
            document.documentElement.dataset.cursor = "grabbing";
          }}
          onPointerOver={() => {
            if (isActive()) document.documentElement.dataset.cursor = "grab";
          }}
          onPointerOut={() => {
            if (!st.current.dragging) document.documentElement.dataset.cursor = "";
          }}
        />
      </group>
    </>
  );
}
