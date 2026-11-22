"use client";

import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { sparkles } from "./helpers";

/**
 * CHƯƠNG 2 - KHỞI NGUỒN. Nền đỏ rực, tia toả ra từ trái. Nửa trái để trống cho tiêu đề chữ trắng;
 * vụ nổ giấy be nằm phía sau chồng khung tranh bên phải như một "đèn sân khấu".
 * Đường chân trời hạ thấp để chỉ lộ ngọn các toà nhà.
 */
const BACKDROP: BackdropOpts = {
  a: "#dc2a20",
  b: "#c8201a",
  rays: 24,
  center: [0.24, 0.62],
  dots: PALETTE.ink,
  dotAmt: 0.45,
  dotScale: 52,
  dotDir: [0, -1],
};

const LAYERS: LayerSpec[] = [
  { key: "burstA", z: -28, x: 0.5, y: 0.02, w: 1.05, tint: PALETTE.paper, scroll: { rot: 0.6, dz: 6 } },
  { key: "brushB", z: -14, ww: 1.5, y: -0.78, rot: 0.08, tint: PALETTE.ink, scroll: { dx: 0.35, dy: 0.06 } },
  { key: "brushA", z: -9, ww: 1.4, y: -0.95, rot: -0.06, tint: PALETTE.paper, scroll: { dx: -0.3, dz: 2 } },
  { key: "skylineFront", z: -6, ww: 1.3, y: -1.34, bottom: true, scroll: { dy: -0.06, dz: 3 } },
  ...sparkles(5, 12, { z: [-24, -4], size: [0.05, 0.12], tint: PALETTE.paper, spread: [1, 0.9] }),
];

export default function Origin({ art }: { art: Art }) {
  return <ParallaxScene index={1} art={art} layers={LAYERS} backdrop={BACKDROP} />;
}
