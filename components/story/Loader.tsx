"use client";

import { useT } from "@/lib/i18n";
import { useStory } from "@/lib/store";

/** Màn chờ: tấm mực đen phủ kín, tan (kéo lên) khi canvas đã vẽ xong khung hình đầu tiên */
export function Loader() {
  const t = useT();
  const ready = useStory((s) => s.ready);
  const webgl = useStory((s) => s.webgl);
  const done = ready || !webgl;

  return (
    <div
      aria-hidden={done}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 bg-comic-ink text-comic-paper transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
      style={{ transform: done ? "translateY(-101%)" : "translateY(0)" }}
    >
      <p className="font-comic text-3xl uppercase tracking-[0.18em] sm:text-5xl">
        {t.story.loader}
        <span className="text-comic-red">...</span>
      </p>
      <div className="h-4 w-[min(70vw,360px)] overflow-hidden border-[3px] border-comic-paper">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, var(--cm-red) 0 10px, var(--cm-ink) 10px 20px)",
            backgroundSize: "40px 40px",
            animation: "cm-stripes 0.7s linear infinite",
          }}
        />
      </div>
    </div>
  );
}
