import { mulberry } from "@/lib/art/rough";
import type { LayerSpec } from "../ParallaxScene";

/**
 * Rải các ngôi sao lấp lánh ở nhiều độ sâu (seed cố định => bố cục ổn định giữa các lần tải).
 * Mỗi ngôi có độ trôi/xoay riêng theo cuộn, ngôi càng gần camera (z lớn) càng lướt nhanh.
 */
export function sparkles(
  n: number,
  seed: number,
  o: {
    z: [number, number];
    size: [number, number];
    tint?: string;
    spread?: [number, number];
    opacity?: number;
  }
): LayerSpec[] {
  const r = mulberry(seed);
  return Array.from({ length: n }, () => {
    const z = o.z[0] + r() * (o.z[1] - o.z[0]);
    return {
      key: "sparkle",
      z,
      x: (r() * 2 - 1) * (o.spread?.[0] ?? 1),
      y: (r() * 2 - 1) * (o.spread?.[1] ?? 0.95),
      w: o.size[0] + r() * (o.size[1] - o.size[0]),
      rot: r() * 1.2,
      tint: o.tint,
      opacity: o.opacity,
      boil: 0.006,
      scroll: {
        dy: (r() - 0.35) * 0.5,
        dz: 3 + r() * 7,
        rot: (r() - 0.5) * 1.6,
      },
    } satisfies LayerSpec;
  });
}
