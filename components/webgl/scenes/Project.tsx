"use client";

import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { sparkles } from "./helpers";

/**
 * CHƯƠNG 5 - DỰ ÁN. Bên trong cánh cổng: đường hầm 14 vòng mực xếp dọc trục z.
 * Mỗi vòng có `dz` lớn nên cả đường hầm lao về phía camera khi cuộn; vòng nào bay qua mặt
 * camera (z > 12) thì biến mất => cảm giác đang bay xuyên qua.
 * Chuyển động tưởng phức tạp nhưng chỉ là 14 lớp giống hệt nhau ở 14 độ sâu.
 */
const BACKDROP: BackdropOpts = {
  a: "#0b0b0b",
  b: "#2b0906",
  rays: 28,
  center: [0.5, 0.5],
};

const RING_TINTS = [PALETTE.red, PALETTE.redDeep, PALETTE.red, PALETTE.paper];

const RINGS: LayerSpec[] = Array.from({ length: 14 }, (_, i) => ({
  key: i % 2 ? "ringA" : "ringB",
  z: -84 + i * 5.9,
  x: 0,
  y: 0,
  w: 0.95,
  rot: i * 0.37,
  tint: RING_TINTS[i % RING_TINTS.length],
  boil: 0.004,
  scroll: { dz: 70, rot: (i % 2 ? 1 : -1) * 0.5 },
}));

const LAYERS: LayerSpec[] = [
  // ánh sáng cuối đường hầm
  { key: "burstA", z: -96, x: 0, y: 0, w: 0.45, tint: PALETTE.paper, scroll: { rot: 0.3, dz: 8 } },
  ...RINGS,
  ...sparkles(7, 71, { z: [-60, 2], size: [0.04, 0.12], tint: PALETTE.paper, spread: [1, 0.9] }),
];

export default function Project({ art }: { art: Art }) {
  return <ParallaxScene index={4} art={art} layers={LAYERS} backdrop={BACKDROP} />;
}
