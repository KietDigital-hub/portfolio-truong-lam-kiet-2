"use client";

import { useT } from "@/lib/i18n";
import { alsoTools } from "@/lib/profile";
import { useChapterTimeline, type Beat } from "../useChapterTimeline";

function build({ tl, at, q }: Beat) {
  tl.fromTo(q(".t-head"), { autoAlpha: 0, x: -50 }, { autoAlpha: 1, x: 0, duration: at(0.06) }, 0);
  tl.to(q(".t-head"), { autoAlpha: 0, x: -30, duration: at(0.06) }, at(0.94));
}

/**
 * Phần 3: chỉ có tiêu đề + mô tả ngắn + nhãn trọng tâm (video AI phim / affiliate).
 * Toàn bộ công cụ nằm ở lưới nhãn dán WebGL bên phải (StickerField), luôn hiện đủ.
 */
export function Tools() {
  const t = useT();
  const x = t.story.tools;
  const ref = useChapterTimeline(2, build);

  return (
    <div ref={ref} className="chapter-ov">
      <div className="t-head absolute left-4 top-[4.8rem] w-[min(92vw,560px)] sm:left-[5vw] sm:top-[18vh] sm:w-[36vw]">
        <span className="cm-kicker">{t.story.sections[2]}</span>
        <h2 className="cm-title mt-4 text-[clamp(1.9rem,4.4vw,4rem)] text-comic-paper">{x.title}</h2>
        <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-comic-paper/85 sm:text-base">
          {x.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {x.focus.map((f) => (
            <span
              key={f}
              className="inline-flex items-center border-2 border-comic-paper bg-comic-red px-2.5 py-0.5 font-comic text-sm uppercase tracking-wider text-comic-white"
            >
              {f}
            </span>
          ))}
        </div>
        <div className="mt-3 hidden flex-wrap items-center gap-2 sm:flex">
          <span className="cm-hand text-xl text-comic-paper/70">{x.alsoLabel}:</span>
          {alsoTools.map((a) => (
            <span key={a} className="cm-chip">
              {a}
            </span>
          ))}
        </div>
        <p className="cm-hand mt-4 hidden text-2xl text-comic-red sm:block">{x.hint}</p>
      </div>
    </div>
  );
}
