"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Con trỏ vòng tròn chỉ hiện với chuột (pointer: fine).
 * Trạng thái (`html[data-cursor]`) do các vật thể WebGL đặt khi hover (grab/pointer),
 * còn link/nút DOM thì ta tự nhận ở đây.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const html = document.documentElement;
    html.classList.add("has-cursor");
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const hit = (e.target as HTMLElement | null)?.closest("a, button, [data-interactive]");
      // chỉ chạm tới dataset khi thật sự đang ở phần tử DOM tương tác; WebGL tự lo phần còn lại
      if (hit) html.dataset.cursor = "pointer";
      else if (html.dataset.cursor === "pointer" && e.target === document.body) html.dataset.cursor = "";
    };
    const onOut = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest("a, button, [data-interactive]")) {
        html.dataset.cursor = "";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      html.classList.remove("has-cursor");
      html.dataset.cursor = "";
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return <div ref={ref} className="cm-cursor" aria-hidden="true" />;
}
