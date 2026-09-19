"use client";

import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { sparkles } from "./helpers";

/**
 * CHƯƠNG 6 - KẾT. Hoàng hôn: mặt trời đỏ lặn dần sau thành phố, nối lại với cảnh mở đầu
 * (cùng bảng tranh, khác ánh sáng) để câu chuyện khép vòng.
 */
const BACKDROP: BackdropOpts = {
  a: "#efe4c8",
  b: "#e6d9bd",
  rays: 30,
  center: [0.5, 0.34],
  dots: PALETTE.ink,
  dotAmt: 0.16,
  dotScale: 56,
  dotDir: [0, -1],
};

const LAYERS: LayerSpec[] = [
  { key: "sun", z: -34, x: 0, y: 0.06, w: 0.92, scroll: { dy: -0.3, dz: 3 } },
  { key: "cloudA", z: -26, x: -0.66, y: 0.66, w: 0.5, tint: PALETTE.white, scroll: { dx: 0.3 } },
  { key: "cloudB", z: -22, x: 0.66, y: 0.5, w: 0.38, tint: PALETTE.white, scroll: { dx: -0.25 } },
  { key: "skylineBack", z: -18, ww: 1.3, y: -1.2, bottom: true, scroll: { dy: -0.04 } },
  { key: "brushA", z: -10, ww: 1.35, y: -0.8, rot: -0.05, tint: PALETTE.red, scroll: { dx: -0.25 } },
  { key: "skylineFront", z: -7, ww: 1.3, y: -1.32, bottom: true, scroll: { dy: -0.06 } },
  { key: "paperTear", z: 1, ww: 1.2, y: -1.04, bottom: true },
  ...sparkles(6, 90, { z: [-30, -12], size: [0.05, 0.1], tint: PALETTE.white, spread: [1, 0.9], opacity: 0.9 }),
];

export default function Finale({ art }: { art: Art }) {
  return <ParallaxScene index={5} art={art} layers={LAYERS} backdrop={BACKDROP} />;
}
