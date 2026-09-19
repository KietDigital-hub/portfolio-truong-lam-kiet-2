import {
  COLORS,
  blobPoints,
  createCanvas,
  fillPoly,
  halftone,
  hatch,
  inkStroke,
  mulberry,
  roughPoly,
  roundRect,
  tracePoly,
  type Pt,
} from "./rough";

const { ink, paper, beigeDeep, red, white } = COLORS;

type Drawing = HTMLCanvasElement;

/* ------------------------------------------------------------------ MẶT TRỜI */

/** Mặt trời đỏ: viền mực rung, đổ bóng bằng chấm halftone về phía dưới-phải */
export function drawSun(): Drawing {
  const [c, ctx] = createCanvas(1024, 1024);
  const r = mulberry(11);
  const cx = 512;
  const cy = 512;
  const R = 440;
  const pts = blobPoints(cx, cy, R, 72, r, 0.016);

  fillPoly(ctx, pts, red);

  ctx.save();
  tracePoly(ctx, pts);
  ctx.clip();
  // càng xa góc sáng (trên-trái) chấm càng to
  halftone(ctx, { x: 0, y: 0, w: 1024, h: 1024 }, 26, (x, y) => {
    const t = ((x - cx) * 0.72 + (y - cy) * 0.72) / R;
    return Math.max(0, Math.min(1, (t - 0.1) / 0.85)) * 11.5;
  });
  ctx.restore();

  inkStroke(ctx, pts, r, { width: 16, jitter: 4, passes: 2, closed: true });

  // vệt sáng be ở góc trên-trái
  ctx.strokeStyle = paper;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.82, Math.PI * 1.08, Math.PI * 1.42);
  ctx.stroke();
  return c;
}

/* ------------------------------------------------------------------ ĐƯỜNG CHÂN TRỜI */

/**
 * Đường chân trời thành phố. `back`: nền be sậm, chỉ nét viền + gạch bóng (lùi xa, nhẹ).
 * `front`: đen đặc, cửa sổ sáng be/đỏ, ăng-ten, bể nước (áp sát, nặng).
 */
export function drawSkyline(kind: "back" | "front", seed: number): Drawing {
  const W = 2400;
  const H = 760;
  const [c, ctx] = createCanvas(W, H);
  const r = mulberry(seed);
  const front = kind === "front";

  let x = -30;
  while (x < W + 30) {
    const bw = (front ? 120 : 100) + r() * (front ? 150 : 140);
    const bh = front ? 150 + r() * 330 : 230 + r() * 380;
    const top = H - bh;

    const outline: Pt[] = roughPoly(
      [
        [x, H + 12],
        [x, top],
        [x + bw, top + (r() - 0.5) * 10],
        [x + bw, H + 12],
      ],
      r,
      2.2
    );

    if (front) {
      ctx.fillStyle = ink;
      tracePoly(ctx, outline, false);
      ctx.fill();
    } else {
      ctx.fillStyle = beigeDeep;
      tracePoly(ctx, outline, false);
      ctx.fill();
      // gạch bóng ở mặt phải toà nhà
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + bw * 0.62, top, bw * 0.38 + 2, bh + 20);
      ctx.clip();
      hatch(ctx, { x: x + bw * 0.6, y: top, w: bw * 0.4, h: bh }, r, {
        gap: 13,
        angle: -0.85,
        width: 2.6,
      });
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6;
      tracePoly(ctx, outline, false);
      ctx.stroke();
    }

    // cửa sổ
    const cols = Math.max(1, Math.floor((bw - 34) / 38));
    const rows = Math.max(1, Math.floor((bh - 70) / 54));
    const gx = (bw - cols * 38) / 2 + 9;
    for (let ry = 0; ry < rows; ry++) {
      for (let cx = 0; cx < cols; cx++) {
        const wx = x + gx + cx * 38 + (r() - 0.5) * 2;
        const wy = top + 34 + ry * 54 + (r() - 0.5) * 2;
        const roll = r();
        if (front) {
          if (roll < 0.5) {
            ctx.fillStyle = paper;
            ctx.fillRect(wx, wy, 20, 30);
          } else if (roll < 0.62) {
            ctx.fillStyle = red;
            ctx.fillRect(wx, wy, 20, 30);
          }
        } else if (roll < 0.7) {
          ctx.strokeStyle = ink;
          ctx.lineWidth = 3;
          ctx.strokeRect(wx, wy, 20, 30);
        }
      }
    }

    // chi tiết mái
    if (front) {
      const feat = r();
      if (feat < 0.32) {
        // ăng-ten + đèn báo đỏ
        const ax = x + bw * (0.3 + r() * 0.4);
        const ah = 70 + r() * 90;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(ax, top + 4);
        ctx.lineTo(ax, top - ah);
        ctx.stroke();
        ctx.fillStyle = red;
        ctx.beginPath();
        ctx.arc(ax, top - ah, 9, 0, Math.PI * 2);
        ctx.fill();
      } else if (feat < 0.55) {
        // bể nước
        const tx = x + bw * 0.5;
        ctx.fillStyle = ink;
        ctx.fillRect(tx - 34, top - 62, 68, 50);
        ctx.beginPath();
        ctx.moveTo(tx - 42, top - 62);
        ctx.lineTo(tx, top - 92);
        ctx.lineTo(tx + 42, top - 62);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(tx - 30, top - 14, 6, 16);
        ctx.fillRect(tx + 24, top - 14, 6, 16);
      } else if (feat < 0.68) {
        // bảng hiệu đỏ
        ctx.fillStyle = red;
        ctx.fillRect(x + bw * 0.2, top - 54, bw * 0.6, 40);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 5;
        ctx.strokeRect(x + bw * 0.2, top - 54, bw * 0.6, 40);
      }
    }

    x += bw - 8;
  }
  return c;
}

/* ------------------------------------------------------------------ MÂY */

export function drawCloud(seed: number): Drawing {
  const [c, ctx] = createCanvas(1024, 512);
  const r = mulberry(seed);
  const n = 6 + Math.floor(r() * 2);
  const blobs: Pt[][] = [];
  const grow: Pt[][] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const cx = 140 + t * 744;
    const rad = 78 + Math.sin(t * Math.PI) * 62 + r() * 26;
    const cy = 330 - Math.sin(t * Math.PI) * 80 - r() * 24;
    blobs.push(blobPoints(cx, cy, rad, 28, r, 0.04));
    grow.push(blobPoints(cx, cy, rad + 13, 28, r, 0.04));
  }
  // đáy phẳng để mây "nằm" được
  const baseY = 388;

  // nét viền: tô đen các bóng phình to hơn, rồi tô trắng bóng thật => viền hợp nhất tự nhiên
  ctx.fillStyle = ink;
  grow.forEach((p) => {
    tracePoly(ctx, p);
    ctx.fill();
  });
  ctx.fillRect(150, baseY - 60, 720, 27);
  ctx.fillStyle = white;
  blobs.forEach((p) => {
    tracePoly(ctx, p);
    ctx.fill();
  });
  ctx.fillRect(150, baseY - 60, 720, 20);

  // cắt phần thừa dưới đáy phẳng
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillRect(0, baseY + 14, 1024, 200);
  // gạch bóng chỉ phủ lên chỗ đã có mây (source-atop)
  ctx.globalCompositeOperation = "source-atop";
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 318, 1024, 90);
  ctx.clip();
  hatch(ctx, { x: 0, y: 300, w: 1024, h: 120 }, r, { gap: 15, angle: -0.6, width: 3 });
  ctx.restore();
  ctx.globalCompositeOperation = "source-over";
  return c;
}

/* ------------------------------------------------------------------ NÉT CỌ KHÔ */

/** Nét cọ khô màu trắng (nhuộm màu bằng uTint): nhiều sợi song song, dài ngắn khác nhau */
export function drawBrush(seed: number): Drawing {
  const W = 2400;
  const H = 420;
  const [c, ctx] = createCanvas(W, H);
  const r = mulberry(seed);
  const strands = 110;
  const thick = H * 0.72;
  ctx.strokeStyle = white;

  for (let k = 0; k < strands; k++) {
    const t = k / (strands - 1);
    const off = (t - 0.5) * thick;
    const edge = Math.abs(t - 0.5) * 2; // 0 giữa, 1 mép
    if (edge > 0.7 && r() < 0.22) continue; // mép hay bị hở => cọ khô
    const len = W * (0.72 + r() * 0.26) * (1 - edge * 0.16);
    const x0 = (W - len) / 2 + (r() - 0.5) * W * 0.05;
    ctx.lineWidth = (thick / strands) * (2.2 + r() * 1.6);
    ctx.beginPath();
    const y0 = H / 2 + off;
    ctx.moveTo(x0, y0);
    const seg = 14;
    for (let s = 1; s <= seg; s++) {
      const px = x0 + (len * s) / seg;
      const py = y0 + Math.sin(s * 0.6 + k * 0.4) * 3 + (r() - 0.5) * 3;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  return c;
}

/* ------------------------------------------------------------------ VẾT MỰC BẮN */

export function drawSplat(seed: number): Drawing {
  const [c, ctx] = createCanvas(720, 720);
  const r = mulberry(seed);
  const cx = 360;
  const cy = 360;
  ctx.fillStyle = white;

  // thân
  const core = blobPoints(cx, cy, 150, 30, r, 0.12);
  fillPoly(ctx, core, white);

  // các tia mực: chuỗi chấm nhỏ dần + gai thon
  const arms = 13 + Math.floor(r() * 4);
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * Math.PI * 2 + (r() - 0.5) * 0.3;
    const reach = 150 + r() * 170;
    // gai
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a - 0.11) * 120, cy + Math.sin(a - 0.11) * 120);
    ctx.lineTo(cx + Math.cos(a) * reach, cy + Math.sin(a) * reach);
    ctx.lineTo(cx + Math.cos(a + 0.11) * 120, cy + Math.sin(a + 0.11) * 120);
    ctx.closePath();
    ctx.fill();
    // giọt rời
    const drops = 2 + Math.floor(r() * 3);
    for (let d = 0; d < drops; d++) {
      const dd = reach + 14 + d * (16 + r() * 18);
      const rad = Math.max(3, 24 - d * 7 - r() * 4);
      if (dd > 340) continue;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * dd, cy + Math.sin(a) * dd, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // chấm li ti
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2;
    const d = 190 + r() * 150;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + r() * 5, 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

/* ------------------------------------------------------------------ NỔ "POW" */

/** Hình nổ truyện tranh: ruột trắng (nhuộm được) + viền đen kép */
export function drawBurst(seed: number): Drawing {
  const [c, ctx] = createCanvas(1024, 1024);
  const r = mulberry(seed);
  const cx = 512;
  const cy = 512;
  const spikes = 20 + Math.floor(r() * 5);
  const pts: Pt[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const outer = i % 2 === 0;
    const rad = outer ? 470 - r() * 70 : 300 + r() * 50;
    pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
  }
  // viền đen dày (tô đen bản phình) rồi ruột trắng
  ctx.fillStyle = ink;
  tracePoly(ctx, pts.map(([x, y]) => [cx + (x - cx) * 1.03, cy + (y - cy) * 1.03] as Pt));
  ctx.fill();
  ctx.fillStyle = white;
  tracePoly(ctx, pts.map(([x, y]) => [cx + (x - cx) * 0.965, cy + (y - cy) * 0.965] as Pt));
  ctx.fill();
  // nét mảnh bên trong
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  tracePoly(ctx, pts.map(([x, y]) => [cx + (x - cx) * 0.86, cy + (y - cy) * 0.86] as Pt));
  ctx.stroke();
  return c;
}

/* ------------------------------------------------------------------ SAO LẤP LÁNH */

export function drawSparkle(): Drawing {
  const [c, ctx] = createCanvas(256, 256);
  ctx.fillStyle = white;
  ctx.beginPath();
  ctx.moveTo(128, 8);
  ctx.quadraticCurveTo(128, 128, 248, 128);
  ctx.quadraticCurveTo(128, 128, 128, 248);
  ctx.quadraticCurveTo(128, 128, 8, 128);
  ctx.quadraticCurveTo(128, 128, 128, 8);
  ctx.fill();
  return c;
}

/* ------------------------------------------------------------------ VÒNG (đường hầm cổng) */

/** Vòng mực rung, tâm rỗng - xếp nhiều vòng dọc trục z thành đường hầm */
export function drawRing(seed: number): Drawing {
  const [c, ctx] = createCanvas(1024, 1024);
  const r = mulberry(seed);
  ctx.strokeStyle = white;
  const outer = blobPoints(512, 512, 440, 60, r, 0.02);
  ctx.lineWidth = 58;
  tracePoly(ctx, outer);
  ctx.stroke();
  // vệt cọ mảnh phía trong
  const inner = blobPoints(512, 512, 372, 48, r, 0.03);
  ctx.lineWidth = 12;
  tracePoly(ctx, inner);
  ctx.stroke();
  return c;
}

/* ------------------------------------------------------------------ GIẤY XÉ */

/** Dải giấy xé mép răng cưa ở đáy khung hình */
export function drawPaperTear(seed: number): Drawing {
  const W = 2400;
  const H = 320;
  const [c, ctx] = createCanvas(W, H);
  const r = mulberry(seed);
  const top: Pt[] = [];
  let y = 96;
  for (let x = -20; x <= W + 20; x += 26 + r() * 30) {
    y += (r() - 0.5) * 34;
    y = Math.max(50, Math.min(150, y));
    top.push([x, y]);
  }
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.moveTo(-20, H + 10);
  top.forEach(([x, yy]) => ctx.lineTo(x, yy));
  ctx.lineTo(W + 20, H + 10);
  ctx.closePath();
  ctx.fill();
  // thớ giấy
  ctx.strokeStyle = beigeDeep;
  ctx.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const x0 = r() * W;
    const y0 = 170 + r() * 140;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + 30 + r() * 120, y0 + (r() - 0.5) * 6);
    ctx.stroke();
  }
  // nét mực ở mép xé
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  tracePoly(ctx, top, false);
  ctx.stroke();
  return c;
}

/* ------------------------------------------------------------------ LỌ MỰC */

/**
 * Lọ mực (đứng thẳng, miệng ở trên). Viền giấy dày ngoài cùng để nổi trên mọi nền.
 * Miệng lọ nằm ở v = BOTTLE_MOUTH_V (0 = đáy ảnh, 1 = đỉnh ảnh).
 */
export const BOTTLE_W = 512;
export const BOTTLE_H = 768;
export const BOTTLE_MOUTH_V = (BOTTLE_H - 150) / BOTTLE_H;

export function drawInkBottle(): Drawing {
  const [c, ctx] = createCanvas(BOTTLE_W, BOTTLE_H);
  const r = mulberry(29);

  const body = () => {
    ctx.beginPath();
    ctx.moveTo(206, 150);
    ctx.lineTo(206, 250);
    ctx.quadraticCurveTo(206, 300, 130, 322);
    ctx.lineTo(112, 342);
    ctx.lineTo(112, 690);
    ctx.quadraticCurveTo(112, 732, 154, 732);
    ctx.lineTo(358, 732);
    ctx.quadraticCurveTo(400, 732, 400, 690);
    ctx.lineTo(400, 342);
    ctx.lineTo(382, 322);
    ctx.quadraticCurveTo(306, 300, 306, 250);
    ctx.lineTo(306, 150);
    ctx.closePath();
  };

  // viền giấy (halo) -> viền mực -> ruột đen
  body();
  ctx.strokeStyle = paper;
  ctx.lineWidth = 44;
  ctx.stroke();
  body();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 18;
  ctx.stroke();
  body();
  ctx.fillStyle = ink;
  ctx.fill();

  // gờ miệng lọ
  roundRect(ctx, 190, 132, 132, 30, 12);
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.stroke();

  // nhãn
  roundRect(ctx, 138, 462, 236, 200, 14);
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = red;
  ctx.beginPath();
  ctx.arc(256, 548, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  ctx.stroke();
  // giọt mực trên nhãn
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(256, 512);
  ctx.quadraticCurveTo(292, 550, 256, 578);
  ctx.quadraticCurveTo(220, 550, 256, 512);
  ctx.fill();
  // vạch chữ giả
  ctx.fillStyle = ink;
  ctx.fillRect(176, 626, 160, 8);
  ctx.fillRect(196, 642, 120, 6);

  // vệt phản quang trên kính
  ctx.strokeStyle = white;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(140, 380 + r() * 4);
  ctx.quadraticCurveTo(134, 420, 140, 450);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(140, 672);
  ctx.lineTo(140, 700);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(228, 176);
  ctx.lineTo(228, 236);
  ctx.stroke();
  return c;
}

/* ------------------------------------------------------------------ STICKER CÔNG CỤ */

/** Thẻ nhãn dán: bóng đen lệch, viền dày, logo trong khung đen, dải đỏ ghi tên công cụ */
export function drawSticker(
  logo: HTMLImageElement,
  label: string,
  font: string,
  accent: string
): Drawing {
  const [c, ctx] = createCanvas(512, 512);
  const S = 16; // độ lệch bóng

  roundRect(ctx, 22 + S, 22 + S, 440, 440, 34);
  ctx.fillStyle = ink;
  ctx.fill();

  roundRect(ctx, 22, 22, 440, 440, 34);
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 14;
  ctx.stroke();

  // khung logo
  ctx.save();
  roundRect(ctx, 54, 54, 376, 268, 20);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.clip();
  const side = 268;
  ctx.drawImage(logo, 54 + (376 - side) / 2, 54, side, side);
  ctx.restore();
  roundRect(ctx, 54, 54, 376, 268, 20);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.stroke();

  // dải tên: cao và chữ to để tên ngắn vẫn đọc rõ khi sticker chỉ ~110px trên điện thoại
  roundRect(ctx, 54, 338, 376, 98, 14);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.stroke();

  let size = 72;
  ctx.font = `${size}px ${font}`;
  const text = label.toUpperCase();
  while (ctx.measureText(text).width > 340 && size > 20) {
    size -= 2;
    ctx.font = `${size}px ${font}`;
  }
  ctx.fillStyle = white;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 242, 390);
  return c;
}

/* ------------------------------------------------------------------ TIÊU ĐỀ KHỔNG LỒ */

/**
 * Chữ tiêu đề cỡ poster: mỗi dòng tự co để vừa bề ngang, dòng cuối được phép phình to hơn.
 * Bóng đỏ lệch phía sau + viền dày để chữ "nặng" như in offset.
 */
export function drawTitle(lines: string[], font: string): { canvas: Drawing; aspect: number } {
  const W = 2400;
  const measure = createCanvas(8, 8)[1];
  const sizes = lines.map((line, i) => {
    measure.font = `400 400px ${font}`;
    const w = measure.measureText(line).width || 1;
    const fit = (400 * (W * 0.92)) / w;
    return Math.min(fit, i === 0 ? 420 : 620);
  });
  const lineH = sizes.map((s) => s * 1.12);
  const pad = sizes[0] * 0.34;
  const H = Math.ceil(pad + lineH.reduce((a, b) => a + b, 0) + sizes[sizes.length - 1] * 0.08);

  const [c, ctx] = createCanvas(W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  let y = pad;
  lines.forEach((line, i) => {
    y += sizes[i] * 0.98;
    ctx.font = `400 ${sizes[i]}px ${font}`;
    // bóng đỏ
    ctx.fillStyle = red;
    ctx.fillText(line, W / 2 + 14, y + 16);
    ctx.strokeStyle = red;
    ctx.lineWidth = 10;
    ctx.strokeText(line, W / 2 + 14, y + 16);
    // chữ đen + viền dày
    ctx.fillStyle = ink;
    ctx.fillText(line, W / 2, y);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 12;
    ctx.strokeText(line, W / 2, y);
    y += sizes[i] * 0.14;
  });
  return { canvas: c, aspect: W / H };
}
