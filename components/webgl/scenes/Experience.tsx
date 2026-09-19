"use client";

import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { useMetrics } from "../metrics";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { Portal } from "../props/Portal";
import { sparkles } from "./helpers";

/**
 * PHẦN 4 - KINH NGHIỆM. Giấy be sáng, tia đen toả ra từ đúng tâm cánh cổng.
 * Cổng là NÚT bấm để xem chi tiết công việc; nó nằm bên phải (desktop) hoặc phía dưới (mobile).
 * Khi cuộn tiếp, cổng cũng là tâm của shader chuyển cảnh sang phần Dự án.
 */
const BACKDROP: BackdropOpts = {
  a: "#f0e6cb",
  b: "#e6d9bd",
  rays: 34,
  center: [0.76, 0.49],
  dots: PALETTE.ink,
  dotAmt: 0.4,
  dotScale: 56,
  dotDir: [0, -1],
};

const LAYERS: LayerSpec[] = [
  { key: "sun", z: -34, x: -0.62, y: 0.42, w: 0.46, scroll: { dy: -0.3, dz: 4 } },
  { key: "cloudA", z: -24, x: 0.1, y: 0.82, w: 0.42, tint: PALETTE.white, scroll: { dx: -0.3 } },
  { key: "skylineBack", z: -16, ww: 1.3, y: -1.22, bottom: true, scroll: { dy: -0.05, dz: 3 } },
  { key: "brushB", z: -10, ww: 1.4, y: -0.5, rot: -0.08, tint: PALETTE.red, scroll: { dx: -0.3, dz: 2 } },
  { key: "skylineFront", z: -6, ww: 1.3, y: -1.3, bottom: true, scroll: { dy: -0.08, dz: 4 } },
  ...sparkles(6, 44, { z: [-30, -10], size: [0.05, 0.1], tint: PALETTE.ink, spread: [1, 0.9], opacity: 0.85 }),
  { key: "splatA", z: 3, x: 0.96, y: -0.86, w: 0.5, tint: PALETTE.ink, scroll: { dz: 9, rot: 0.4 } },
];

export default function Experience({ art }: { art: Art }) {
  const m = useMetrics();
  return (
    <ParallaxScene index={3} art={art} layers={LAYERS} backdrop={BACKDROP}>
      <Portal m={m} />
    </ParallaxScene>
  );
}
