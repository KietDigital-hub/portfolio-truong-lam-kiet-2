import { CanvasTexture, SRGBColorSpace, Texture } from "three";
import { tools } from "@/lib/profile";
import { COLORS } from "./rough";
import {
  drawBrush,
  drawBurst,
  drawCloud,
  drawInkBottle,
  drawPaperTear,
  drawRing,
  drawSparkle,
  drawSkyline,
  drawSplat,
  drawSticker,
  drawSun,
  drawTitle,
} from "./draw";

/**
 * Toàn bộ "kho tranh" của câu chuyện: mọi texture được vẽ MỘT LẦN khi tải trang rồi dùng lại ở
 * mọi scene (không tạo texture trong vòng lặp render => không giật, không rò bộ nhớ GPU).
 */
export type Art = {
  tex: Record<string, Texture>;
  /** width / height của từng texture (dùng để dựng đúng tỉ lệ mặt phẳng) */
  aspect: Record<string, number>;
  /** key các sticker công cụ, đúng thứ tự trong lib/profile.ts */
  stickerKeys: string[];
  /** tên hiển thị tương ứng */
  stickerNames: string[];
};

const DISPLAY_FALLBACK = "Impact, 'Arial Black', sans-serif";

/** next/font đặt tên family có hậu tố băm; đọc lại từ biến CSS thay vì đoán tên */
export function displayFont(): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--nf-anton").trim();
  return v ? `${v}, ${DISPLAY_FALLBACK}` : DISPLAY_FALLBACK;
}

async function ensureFonts(family: string) {
  try {
    await document.fonts.load(`400 96px ${family}`, "ƯƠĂÂÊÔĐỆẠ KIETABC");
    await document.fonts.ready;
  } catch {
    // font không nạp được => vẫn vẽ bằng font dự phòng
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Không tải được ảnh: ${src}`));
    img.src = src;
  });
}

function fromCanvas(canvas: HTMLCanvasElement): Texture {
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export async function createArt(): Promise<Art> {
  const family = displayFont();
  const [images] = await Promise.all([
    Promise.all([loadImage("/images/portrait-cutout.png"), ...tools.map((t) => loadImage(t.image))]),
    ensureFonts(family),
  ]);
  const [portrait, ...logos] = images;

  const tex: Record<string, Texture> = {};
  const aspect: Record<string, number> = {};

  const addCanvas = (key: string, c: HTMLCanvasElement) => {
    tex[key] = fromCanvas(c);
    aspect[key] = c.width / c.height;
  };

  addCanvas("sun", drawSun());
  addCanvas("skylineBack", drawSkyline("back", 101));
  addCanvas("skylineFront", drawSkyline("front", 202));
  addCanvas("cloudA", drawCloud(7));
  addCanvas("cloudB", drawCloud(19));
  addCanvas("brushA", drawBrush(3));
  addCanvas("brushB", drawBrush(41));
  addCanvas("splatA", drawSplat(5));
  addCanvas("splatB", drawSplat(23));
  addCanvas("splatC", drawSplat(77));
  addCanvas("burstA", drawBurst(9));
  addCanvas("burstB", drawBurst(31));
  addCanvas("sparkle", drawSparkle());
  addCanvas("ringA", drawRing(13));
  addCanvas("ringB", drawRing(57));
  addCanvas("paperTear", drawPaperTear(17));
  addCanvas("inkBottle", drawInkBottle());

  // chân dung: dùng thẳng ảnh cắt nền, shader sẽ "in riso" lên
  const p = new Texture(portrait);
  p.colorSpace = SRGBColorSpace;
  p.anisotropy = 4;
  p.needsUpdate = true;
  tex.portrait = p;
  aspect.portrait = portrait.naturalWidth / portrait.naturalHeight;

  const accents = [COLORS.red, COLORS.ink];
  const stickerKeys: string[] = [];
  const stickerNames: string[] = [];
  tools.forEach((tool, i) => {
    const key = `sticker${i}`;
    addCanvas(key, drawSticker(logos[i], tool.name, family, accents[i % accents.length]));
    stickerKeys.push(key);
    stickerNames.push(tool.name);
  });

  return { tex, aspect, stickerKeys, stickerNames };
}

/** Tiêu đề khổng lồ - vẽ lại mỗi khi đổi ngôn ngữ (chữ có dấu khác nhau) */
export function makeTitleTexture(lines: string[]): { texture: Texture; aspect: number } {
  const { canvas, aspect } = drawTitle(lines, displayFont());
  return { texture: fromCanvas(canvas), aspect };
}

export function disposeArt(art: Art) {
  Object.values(art.tex).forEach((t) => t.dispose());
}
