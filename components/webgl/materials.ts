import {
  Color,
  DataTexture,
  DoubleSide,
  NearestFilter,
  RedFormat,
  ShaderMaterial,
  Texture,
  UnsignedByteType,
  Vector2,
} from "three";
import { PALETTE } from "@/lib/chapters";
import { backdropFragment, layerFragment, layerVertex } from "@/lib/shaders/layer";
import { portalFragment, propVertex, streamFragment } from "@/lib/shaders/props";

/**
 * Các uniform DÙNG CHUNG cho mọi material: cập nhật 1 lần mỗi frame ở Compositor,
 * hàng chục material đều thấy giá trị mới mà không cần mỗi cái một useFrame.
 * (ShaderMaterial giữ tham chiếu tới object uniform, không sao chép.)
 */
export const shared = {
  uTime: { value: 0 },
  uInk: { value: new Color(PALETTE.ink) },
  uPaper: { value: new Color(PALETTE.paper) },
  uRed: { value: new Color(PALETTE.red) },
};

const base = {
  transparent: true,
  // Vẽ theo "thuật toán hoạ sĩ": thứ tự do renderOrder, không dùng depth buffer.
  // Nhờ vậy các lớp phối cảnh không bao giờ z-fight hay bị cắt bởi nhau.
  depthTest: false,
  depthWrite: false,
  toneMapped: false,
  // sticker bị lật 360° phải còn nhìn thấy ở mặt sau
  side: DoubleSide,
} as const;

export type LayerMatOpts = {
  tint?: string;
  opacity?: number;
  /** 0 = tranh thường, 1 = chân dung in riso */
  mode?: 0 | 1;
  /** biên độ "line boil" (đơn vị UV) */
  boil?: number;
  seed?: number;
  dots?: number;
};

export function createLayerMaterial(tex: Texture, aspect: number, o: LayerMatOpts = {}) {
  const img = tex.image as { width?: number; height?: number } | undefined;
  return new ShaderMaterial({
    ...base,
    uniforms: {
      uMap: { value: tex },
      uTime: shared.uTime,
      uInk: shared.uInk,
      uPaper: shared.uPaper,
      uRed: shared.uRed,
      uTint: { value: new Color(o.tint ?? "#ffffff") },
      uOpacity: { value: o.opacity ?? 1 },
      uBoil: { value: o.boil ?? 0.0035 },
      uSeed: { value: o.seed ?? 0 },
      uMode: { value: o.mode ?? 0 },
      uAspect: { value: aspect },
      uDots: { value: o.dots ?? 92 },
      uTexel: { value: new Vector2(1 / (img?.width || 1024), 1 / (img?.height || 1024)) },
    },
    vertexShader: layerVertex,
    fragmentShader: layerFragment,
  });
}

export type BackdropOpts = {
  a: string;
  b?: string;
  /** số tia (0 = nền phẳng) */
  rays?: number;
  /** tâm các tia (uv, y hướng lên) */
  center?: [number, number];
  dots?: string;
  dotAmt?: number;
  dotScale?: number;
  dotDir?: [number, number];
};

export function createBackdropMaterial(o: BackdropOpts) {
  return new ShaderMaterial({
    ...base,
    transparent: false,
    uniforms: {
      uTime: shared.uTime,
      uAspect: { value: 1.78 },
      uRays: { value: o.rays ?? 0 },
      uDotScale: { value: o.dotScale ?? 46 },
      uDotAmt: { value: o.dotAmt ?? 0 },
      uCenter: { value: new Vector2(...(o.center ?? [0.5, 0.5])) },
      uDotDir: { value: new Vector2(...(o.dotDir ?? [0, -1])) },
      uA: { value: new Color(o.a) },
      uB: { value: new Color(o.b ?? o.a) },
      uDots: { value: new Color(o.dots ?? PALETTE.ink) },
    },
    vertexShader: layerVertex,
    fragmentShader: backdropFragment,
  });
}

export function createStreamMaterial() {
  return new ShaderMaterial({
    ...base,
    uniforms: {
      uTime: shared.uTime,
      uInk: shared.uInk,
      uPaper: shared.uPaper,
      uGrow: { value: 0 },
      uAlpha: { value: 1 },
    },
    vertexShader: propVertex,
    fragmentShader: streamFragment,
  });
}

export function createPortalMaterial() {
  return new ShaderMaterial({
    ...base,
    uniforms: {
      uTime: shared.uTime,
      uInk: shared.uInk,
      uPaper: shared.uPaper,
      uRed: shared.uRed,
      uOpen: { value: 0 },
      uHover: { value: 0 },
    },
    vertexShader: propVertex,
    fragmentShader: portalFragment,
  });
}

/**
 * Bản đồ chuyển màu 3 bậc cho MeshToonMaterial => bóng đổ chia thành 3 mảng phẳng
 * (cel-shading), đúng chất truyện tranh thay vì gradient mượt.
 */
let toon: DataTexture | null = null;
export function toonGradient() {
  if (!toon) {
    toon = new DataTexture(new Uint8Array([70, 170, 255]), 3, 1, RedFormat, UnsignedByteType);
    toon.minFilter = NearestFilter;
    toon.magFilter = NearestFilter;
    toon.needsUpdate = true;
  }
  return toon;
}
