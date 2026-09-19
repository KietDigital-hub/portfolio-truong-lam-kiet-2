/**
 * Bố cục trang: mỗi phần = 1 scene WebGL + 1 lớp chữ DOM.
 * Chương nào cũng chiếm một đoạn cuộn (`vh`), đoạn cuối của nó dành cho hiệu ứng
 * chuyển cảnh bằng shader sang chương kế tiếp.
 */

/** Loại chuyển cảnh - phải khớp với các nhánh trong lib/shaders/composite.ts */
export const T = {
  LIQUID: 0, // sóng lỏng: nhiễu FBM làm méo cả 2 ảnh, đường mực đen ở mép
  INK: 1, // mực loang từ 1 điểm (lọ mực) rồi hé lộ cảnh sau
  GLITCH: 2, // cắt lát ngang + tách kênh RGB
  PORTAL: 3, // cổng xoáy: vòng tròn mở rộng, cảnh sau bị hút vào
} as const;

export type TransitionKind = (typeof T)[keyof typeof T];

export type ChapterDef = {
  id: string;
  /** độ dài đoạn cuộn, tính theo chiều cao viewport */
  vh: number;
  /** chuyển cảnh sang chương KẾ TIẾP */
  out?: {
    kind: TransitionKind;
    /** hướng quét cho LIQUID (vector đơn vị, y hướng lên) */
    dir?: [number, number];
    /** tâm hiệu ứng (uv, y hướng lên) cho INK / PORTAL - scene có thể ghi đè lúc chạy */
    origin?: [number, number];
  };
};

export const CHAPTERS: ChapterDef[] = [
  { id: "about", vh: 260, out: { kind: T.INK, origin: [0.8, 0.22] } },
  { id: "goals", vh: 340, out: { kind: T.GLITCH } },
  { id: "tools", vh: 240, out: { kind: T.LIQUID, dir: [0, -1] } },
  { id: "experience", vh: 240, out: { kind: T.PORTAL, origin: [0.72, 0.5] } },
  { id: "projects", vh: 300, out: { kind: T.LIQUID, dir: [1, 0.35] } },
  { id: "contact", vh: 240 },
];

export const LAST = CHAPTERS.length - 1;

/** Bảng màu duy nhất của cả site: đen - trắng - đỏ đậm - be cổ điển */
export const PALETTE = {
  ink: "#0b0b0b",
  paper: "#f4ecd8",
  beige: "#e6d9bd",
  beigeDeep: "#d8c79f",
  red: "#e0261d",
  redDeep: "#a9160f",
  white: "#fbf8f0",
} as const;
