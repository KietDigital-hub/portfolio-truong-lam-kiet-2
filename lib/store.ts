import { create } from "zustand";
import type Lenis from "lenis";
import { CHAPTERS, LAST } from "./chapters";

export type Range = { start: number; end: number };

/**
 * DỮ LIỆU NÓNG - đọc/ghi mỗi frame, KHÔNG đi qua React.
 * (Nếu để scroll trong state của React thì mỗi lần cuộn sẽ re-render cả cây.)
 * Scene/shader chỉ việc đọc `frame.scroll` bên trong useFrame.
 */
export const frame = {
  /** vị trí cuộn (px) đã được Lenis làm mượt */
  scroll: 0,
  /** vận tốc cuộn (px/s) - dùng để lắc camera khi cuộn nhanh */
  velocity: 0,
  vh: 1,
  vw: 1,
  /** đoạn cuộn [start, end] của từng chương, đo từ DOM */
  ranges: [] as Range[],
  /** tâm hiệu ứng chuyển cảnh (uv) do scene ghi đè, key = chỉ số chương */
  origins: {} as Record<number, [number, number]>,
  /** con trỏ chuẩn hoá NDC (-1..1, y hướng lên) - đọc được kể cả khi DOM che canvas */
  pointer: { x: 0, y: 0 },
};

/** Đo lại toàn bộ đoạn cuộn từ các thẻ <section id="ch-i">. An toàn khi gọi nhiều lần. */
export function measureRanges() {
  if (typeof window === "undefined") return;
  frame.vh = window.innerHeight;
  frame.vw = window.innerWidth;
  const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  frame.ranges = CHAPTERS.map((_, i) => {
    const el = document.getElementById(`ch-${i}`);
    // getBoundingClientRect + scrollY: đúng bất kể offsetParent là phần tử nào
    const start = el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : 0;
    const end = i === LAST ? max : start + (el ? el.offsetHeight : window.innerHeight);
    return { start, end: Math.max(end, start + 1) };
  });
}

/** Độ dài (px) của đoạn cuộn của một chương */
export function rangeLength(i: number) {
  const r = frame.ranges[i];
  return r ? Math.max(r.end - r.start, 1) : 1;
}

/** Độ dài (px) của đoạn cuộn dành cho hiệu ứng chuyển cảnh cuối mỗi chương */
export function transitionWindow(i: number) {
  const r = frame.ranges[i];
  if (!r) return frame.vh;
  return Math.min(frame.vh * 0.85, (r.end - r.start) * 0.4);
}

/**
 * Phần (0..1) của chương mà nội dung DOM được phép dùng. Phần còn lại là cửa sổ chuyển cảnh,
 * lúc đó chữ đã phải mờ hẳn để shader diễn một mình.
 */
export function activeFraction(i: number) {
  const r = frame.ranges[i];
  if (!r || i === LAST) return 1;
  return Math.max(0.35, 1 - transitionWindow(i) / (r.end - r.start));
}

type Gate = "idle" | "running" | "done";

type StoryState = {
  /** texture đã vẽ xong, canvas sẵn sàng */
  ready: boolean;
  setReady: (v: boolean) => void;
  /** thiết bị có WebGL2 hay không */
  webgl: boolean;
  setWebgl: (v: boolean) => void;
  /** chương đang hiển thị (chỉ đổi khi sang chương khác => HUD mới re-render) */
  chapter: number;
  setChapter: (i: number) => void;
  reduced: boolean;
  setReduced: (v: boolean) => void;
  lenis: Lenis | null;
  setLenis: (l: Lenis | null) => void;

  /** "Micro-moment" tương tác: rót mực để đi tiếp */
  inkGate: Gate;
  triggerInk: () => void;
  resetInk: () => void;

  /** Khung chi tiết "mình đã làm gì" mở ra khi bấm vào vòng xoáy (phần Kinh nghiệm) */
  expOpen: boolean;
  openExperience: () => void;
  closeExperience: () => void;

  goTo: (chapter: number, duration?: number) => void;
};

export const useStory = create<StoryState>((set, get) => ({
  ready: false,
  setReady: (ready) => set({ ready }),
  webgl: true,
  setWebgl: (webgl) => set({ webgl }),
  chapter: 0,
  setChapter: (chapter) => set((s) => (s.chapter === chapter ? s : { chapter })),
  reduced: false,
  setReduced: (reduced) => set({ reduced }),
  lenis: null,
  setLenis: (lenis) => set({ lenis }),

  inkGate: "idle",
  expOpen: false,

  triggerInk: () => {
    if (get().inkGate !== "idle") return;
    set({ inkGate: "running" });
    // chờ dòng mực rót xuống một nhịp rồi mới lật trang (cuộn tự động qua cửa sổ chuyển cảnh)
    window.setTimeout(() => get().goTo(1, 2.6), 900);
    window.setTimeout(() => set({ inkGate: "done" }), 3600);
  },

  resetInk: () => set({ inkGate: "idle" }),

  // Mở khung chi tiết thì khoá cuộn (Lenis.stop) để người đọc xem theo nhịp của mình, không bị trôi mất.
  openExperience: () => {
    if (get().expOpen) return;
    get().lenis?.stop();
    set({ expOpen: true });
  },
  closeExperience: () => {
    if (!get().expOpen) return;
    get().lenis?.start();
    set({ expOpen: false });
  },

  goTo: (chapter, duration = 2) => {
    const r = frame.ranges[chapter];
    if (!r) return;
    const { lenis } = get();
    if (lenis) {
      lenis.scrollTo(r.start, {
        duration,
        easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
    } else {
      window.scrollTo({ top: r.start, behavior: "smooth" });
    }
  },
}));
