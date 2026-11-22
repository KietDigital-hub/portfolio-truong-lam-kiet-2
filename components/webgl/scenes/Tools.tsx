"use client";

import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { useMetrics } from "../metrics";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { StickerField } from "../props/StickerField";
import { sparkles } from "./helpers";

/**
 * PHẦN 3 - CÔNG CỤ THÀNH THẠO. Nền đen: nửa trái tối cho chữ trắng, vụ nổ đỏ sau lưới công cụ
 * bên phải, cọ đỏ vắt dưới đáy, sao lấp lánh nhiều tầng sâu.
 */
const BACKDROP: BackdropOpts = {
  a: "#0b0b0b",
  b: "#171514",
  rays: 30,
  center: [0.7, 0.5],
  dots: "#3a3530",
  dotAmt: 0.45,
  dotScale: 50,
  dotDir: [0, -1],
};

const LAYERS: LayerSpec[] = [
  { key: "burstA", z: -30, x: 0.42, y: 0, w: 1.05, tint: PALETTE.red, scroll: { rot: -0.4, dz: 3 } },
  { key: "brushB", z: -12, ww: 1.4, y: -0.9, rot: 0.08, tint: PALETTE.red, scroll: { dx: -0.3 } },
  ...sparkles(6, 31, { z: [-26, -6], size: [0.04, 0.12], tint: PALETTE.paper, spread: [1, 0.92] }),
];

export default function Tools({ art }: { art: Art }) {
  const m = useMetrics();
  return (
    <ParallaxScene index={2} art={art} layers={LAYERS} backdrop={BACKDROP}>
      <StickerField art={art} m={m} />
    </ParallaxScene>
  );
}
