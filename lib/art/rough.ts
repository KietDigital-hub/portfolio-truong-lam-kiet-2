/**
 * Bộ công cụ "vẽ tay" bằng Canvas 2D: mọi đường thẳng/tròn đều được làm rung nhẹ bằng bộ sinh
 * số ngẫu nhiên CÓ hạt giống (seeded) - cùng seed cho ra đúng cùng một bức tranh mỗi lần tải,
 * nên tranh không "nhảy" giữa các phiên nhưng vẫn trông như người vẽ, không phải vector đều tăm tắp.
 */

export const COLORS = {
  ink: "#0b0b0b",
  paper: "#f4ecd8",
  beige: "#e6d9bd",
  beigeDeep: "#d3c196",
  red: "#e0261d",
  white: "#ffffff",
} as const;

export type Rand = () => number;
export type Pt = [number, number];

/** mulberry32 - PRNG nhỏ gọn, phân bố đủ tốt cho mục đích trang trí */
export function mulberry(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D không khả dụng");
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  return [c, ctx];
}

/** Làm rung từng điểm một khoảng ngẫu nhiên ±j */
export function jitterPts(pts: Pt[], r: Rand, j: number): Pt[] {
  return pts.map(([x, y]) => [x + (r() - 0.5) * 2 * j, y + (r() - 0.5) * 2 * j]);
}

/** Đường cong mượt đi qua các điểm (quadratic qua trung điểm) - tránh góc nhọn cứng */
export function tracePath(ctx: CanvasRenderingContext2D, pts: Pt[], closed = false) {
  ctx.beginPath();
  if (pts.length < 2) return;
  if (closed) {
    const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const start = mid(pts[pts.length - 1], pts[0]);
    ctx.moveTo(start[0], start[1]);
    for (let i = 0; i < pts.length; i++) {
      const m = mid(pts[i], pts[(i + 1) % pts.length]);
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]);
    }
    ctx.closePath();
  } else {
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const m: Pt = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  }
}

/**
 * Nét mực: vẽ `passes` lần, mỗi lần rung lại một chút => hai nét chồng lệch như bút mực thật.
 */
export function inkStroke(
  ctx: CanvasRenderingContext2D,
  pts: Pt[],
  r: Rand,
  { width = 8, color = COLORS.ink, jitter = 2.5, passes = 2, closed = false } = {}
) {
  ctx.strokeStyle = color;
  for (let p = 0; p < passes; p++) {
    ctx.lineWidth = width * (p === 0 ? 1 : 0.55);
    tracePath(ctx, jitterPts(pts, r, jitter), closed);
    ctx.stroke();
  }
}

export function fillPoly(ctx: CanvasRenderingContext2D, pts: Pt[], color: string, closed = true) {
  ctx.fillStyle = color;
  tracePath(ctx, pts, closed);
  ctx.fill();
}

/**
 * Cạnh thẳng nhưng "run tay": chia mỗi đoạn thành các khúc ~`step`px và rung từng điểm giữa.
 * Dùng cho toà nhà, khung tranh - nơi cần góc vuông thật nhưng không được đều như máy.
 */
export function roughPoly(pts: Pt[], r: Rand, jitter = 1.6, step = 42, closed = false): Pt[] {
  const out: Pt[] = [];
  const n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const parts = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 0; k < parts; k++) {
      const t = k / parts;
      const e = k === 0 ? 0.35 : 1; // giữ góc gần nguyên, chỉ rung phần giữa cạnh
      out.push([
        a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 2 * jitter * e,
        a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 2 * jitter * e,
      ]);
    }
  }
  if (!closed) out.push(pts[pts.length - 1]);
  return out;
}

export function tracePoly(ctx: CanvasRenderingContext2D, pts: Pt[], closed = true) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (closed) ctx.closePath();
}

/** Hình tròn "méo": bán kính dao động theo nhiễu tần số thấp */
export function blobPoints(
  cx: number,
  cy: number,
  rad: number,
  n: number,
  r: Rand,
  wobble = 0.03
): Pt[] {
  const phase = r() * Math.PI * 2;
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + Math.sin(a * 3 + phase) * wobble + (r() - 0.5) * wobble * 1.2;
    pts.push([cx + Math.cos(a) * rad * k, cy + Math.sin(a) * rad * k]);
  }
  return pts;
}

/** Gạch bóng song song, cắt theo path đang là clip hiện hành */
export function hatch(
  ctx: CanvasRenderingContext2D,
  bounds: { x: number; y: number; w: number; h: number },
  r: Rand,
  { gap = 14, angle = -0.7, width = 3, color = COLORS.ink } = {}
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  const cx = bounds.x + bounds.w / 2;
  const cy = bounds.y + bounds.h / 2;
  const diag = Math.hypot(bounds.w, bounds.h);
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  for (let y = -diag / 2; y < diag / 2; y += gap) {
    ctx.beginPath();
    ctx.moveTo(-diag / 2, y + (r() - 0.5) * 3);
    ctx.lineTo(diag / 2, y + (r() - 0.5) * 3);
    ctx.stroke();
  }
  ctx.restore();
}

/** Lưới chấm halftone với bán kính do `radiusAt(x, y)` quyết định (0 = bỏ qua) */
export function halftone(
  ctx: CanvasRenderingContext2D,
  bounds: { x: number; y: number; w: number; h: number },
  spacing: number,
  radiusAt: (x: number, y: number) => number,
  color: string = COLORS.ink
) {
  ctx.fillStyle = color;
  const cx = bounds.x + bounds.w / 2;
  const cy = bounds.y + bounds.h / 2;
  const diag = Math.hypot(bounds.w, bounds.h);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  for (let gy = -diag / 2; gy < diag / 2; gy += spacing) {
    for (let gx = -diag / 2; gx < diag / 2; gx += spacing) {
      // toạ độ thật (chưa xoay) để hỏi bán kính
      const wx = cx + (gx * Math.cos(Math.PI / 4) - gy * Math.sin(Math.PI / 4));
      const wy = cy + (gx * Math.sin(Math.PI / 4) + gy * Math.cos(Math.PI / 4));
      const rad = radiusAt(wx, wy);
      if (rad > 0.8) {
        ctx.beginPath();
        ctx.arc(gx, gy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rad: number
) {
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}
