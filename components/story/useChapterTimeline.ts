"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { activeFraction, measureRanges, rangeLength } from "@/lib/store";

export type Beat = {
  tl: gsap.core.Timeline;
  root: HTMLElement;
  /** phần (0..1) của chương mà chữ được dùng; phần sau là cửa sổ chuyển cảnh của shader */
  a: number;
  /** đổi phân số của PHẦN CHỮ (0..1) sang vị trí/độ dài trên timeline của chương */
  at: (x: number) => number;
  /** chọn phần tử con của lớp phủ chương này (giống querySelectorAll nhưng có phạm vi) */
  q: (selector: string) => HTMLElement[];
};

/**
 * Timeline chữ của một chương, scrub theo <section id="ch-{index}"> (cùng trigger với scene WebGL).
 *
 * Quy ước:
 *  - Toàn bộ chương = 1 timeline độ dài 1. Nội dung tự dựng "beat" (đoạn) bằng `at(x)`,
 *    với x ∈ [0,1] tính trên phần chữ được phép (`a`), phần còn lại dành cho shader chuyển cảnh.
 *  - Lớp phủ tự ẩn/hiện: chương > 0 ẩn tới khi cuộn vào, mọi chương ẩn lại ở mốc `a`.
 *  - `build` phải là hàm cố định (khai báo ở module) để hook không dựng lại timeline vô cớ.
 */
export function useChapterTimeline(index: number, build: (beat: Beat) => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const trigger = document.getElementById(`ch-${index}`);
    if (!root || !trigger) return;
    measureRanges();
    const a = activeFraction(index);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${rangeLength(index)}`,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0); // cố định độ dài timeline

      if (index > 0) tl.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, 0);
      tl.to(root, { autoAlpha: 0, duration: 0.001 }, a);

      build({
        tl,
        root,
        a,
        at: (x) => x * a,
        q: (s) => gsap.utils.toArray<HTMLElement>(s, root),
      });
    }, root);

    return () => ctx.revert();
  }, [index, build]);

  return ref;
}
