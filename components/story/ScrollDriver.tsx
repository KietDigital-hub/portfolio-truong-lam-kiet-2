"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { frame, measureRanges, useStory } from "@/lib/store";

/**
 * Nguồn sự thật DUY NHẤT về vị trí cuộn.
 *
 * Lenis làm mượt cuộn; mỗi lần cuộn nó ghi vị trí vào `frame.scroll` (object thường, không
 * phải state React) và nhắc ScrollTrigger cập nhật. Vòng lặp rAF của Lenis được gắn vào
 * gsap.ticker => cả Lenis, ScrollTrigger và GSAP timeline chạy chung một nhịp, không lệch frame.
 */
export function ScrollDriver() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    useStory.getState().setReduced(reduced);

    ScrollTrigger.config({ ignoreMobileResize: true });
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    frame.scroll = 0;

    const lenis = new Lenis({
      autoRaf: false,
      duration: reduced ? 0.01 : 1.15,
      smoothWheel: !reduced,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    useStory.getState().setLenis(lenis);
    // khoá cuộn tới khi tranh vẽ xong (loader còn che màn hình)
    if (!useStory.getState().ready) lenis.stop();
    const unsub = useStory.subscribe((s, prev) => {
      if (s.ready && !prev.ready) lenis.start();
    });

    lenis.on("scroll", (l: Lenis) => {
      frame.scroll = l.scroll;
      // Lenis báo px/frame, quy ra px/s cho dễ hiểu
      frame.velocity = l.velocity * 60;
      ScrollTrigger.update();
    });

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onPointer = (e: PointerEvent) => {
      frame.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      frame.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Đo lại đoạn cuộn khi đổi kích thước (debounce) rồi bảo ScrollTrigger tính lại
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        measureRanges();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", onResize);

    // đo sau khi chữ/ảnh đã ổn định bố cục
    measureRanges();
    const settle = window.setTimeout(() => {
      measureRanges();
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      unsub();
      gsap.ticker.remove(raf);
      lenis.destroy();
      useStory.getState().setLenis(null);
    };
  }, []);

  return null;
}
