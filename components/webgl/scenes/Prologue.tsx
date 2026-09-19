"use client";

import { useMemo } from "react";
import type { Art } from "@/lib/art";
import { PALETTE } from "@/lib/chapters";
import type { BackdropOpts } from "../materials";
import { useMetrics } from "../metrics";
import { ParallaxScene, type LayerSpec } from "../ParallaxScene";
import { InkBottle } from "../props/InkBottle";
import { sparkles } from "./helpers";

/**
 * CHƯƠNG 1 - MỞ ĐẦU. Bình minh trên thành phố giấy be.
 * Thứ tự vẽ (xa → gần): mặt trời, mây, chân trời sau, TÊN, cọ đỏ, chân trời trước,
 * chân dung in riso, dải giấy xé, rồi các vệt mực bay sát camera.
 */
const BACKDROP: BackdropOpts = {
  a: "#eadfc3",
  b: "#f0e7cf",
  rays: 30,
  center: [0.62, 0.62],
  dots: PALETTE.beigeDeep,
  dotAmt: 0.55,
  dotScale: 54,
  dotDir: [0, -1],
};

/**
 * `oneLine`: tiêu đề một dòng (màn ngang) -> dải chữ dẹt trải hết bề ngang, chân dung nhỏ hơn
 * để đầu chỉ che phần dưới của chữ. Màn dọc: tiêu đề hai dòng, nằm cao hơn.
 */
const buildLayers = (oneLine: boolean): LayerSpec[] => [
  { key: "sun", z: -34, x: 0.5, y: 0.34, w: 0.62, scroll: { dy: -0.4, dz: 6, rot: 0.15 } },
  { key: "cloudA", z: -26, x: -0.62, y: 0.6, w: 0.5, tint: PALETTE.white, scroll: { dx: 0.35, dz: 4 } },
  { key: "cloudB", z: -22, x: 0.02, y: 0.86, w: 0.34, tint: PALETTE.white, scroll: { dx: -0.25 } },
  { key: "skylineBack", z: -18, ww: 1.5, y: -1, bottom: true, scroll: { dy: -0.06, dz: 3 } },
  // tiêu đề khổng lồ (texture do Stage vẽ lại theo ngôn ngữ)
  { key: "title", z: -12, ww: 0.94, x: 0, y: oneLine ? 0.56 : 0.5, boil: 0.002, scroll: { dy: 0.28, dz: 4 } },
  { key: "brushA", z: -9, ww: 1.35, y: -0.3, rot: -0.05, tint: PALETTE.red, scroll: { dx: -0.35, dz: 2 } },
  { key: "skylineFront", z: -7, ww: 1.5, y: -1.02, bottom: true, scroll: { dy: -0.1, dz: 5 } },
  {
    key: "portrait",
    z: -2,
    ...(oneLine ? { h: 0.72 } : { ww: 1.12 }),
    x: -0.02,
    y: -1,
    bottom: true,
    mode: 1,
    boil: 0.0015,
    scroll: { dy: -0.45, dz: 4 },
  },
  { key: "paperTear", z: 1, ww: 1.2, y: -1.04, bottom: true, scroll: { dz: 6 } },
  { key: "splatA", z: 4, x: -0.96, y: -0.66, w: 0.5, tint: PALETTE.ink, scroll: { dz: 9, rot: 0.5, dx: -0.2 } },
  { key: "splatB", z: 5, x: 0.98, y: 0.88, w: 0.34, tint: PALETTE.ink, scroll: { dz: 10, rot: -0.6 } },
  ...sparkles(7, 4, { z: [-30, -8], size: [0.05, 0.11], tint: PALETTE.white, spread: [1, 0.9], opacity: 0.9 }),
];

export default function Prologue({ art }: { art: Art }) {
  const m = useMetrics();
  const oneLine = art.aspect.title > 2.6;
  const layers = useMemo(() => buildLayers(oneLine), [oneLine]);
  return (
    <ParallaxScene index={0} art={art} layers={layers} backdrop={BACKDROP}>
      <InkBottle art={art} m={m} />
    </ParallaxScene>
  );
}
