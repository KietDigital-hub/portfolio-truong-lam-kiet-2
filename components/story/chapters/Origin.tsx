"use client";

import { Briefcase, Flag, GraduationCap, Users, type LucideIcon } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useChapterTimeline, type Beat } from "../useChapterTimeline";

const ICONS: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  users: Users,
  briefcase: Briefcase,
  flag: Flag,
};

function build({ tl, at, q }: Beat) {
  const panels = q(".o-panel");
  const n = panels.length;
  const step = 0.78 / n; // mỗi panel chiếm một đoạn đều nhau, chừa 0.08 đầu và 0.14 cuối

  tl.fromTo(q(".o-head"), { autoAlpha: 0, x: -50 }, { autoAlpha: 1, x: 0, duration: at(0.06) }, 0);
  tl.to(q(".o-head"), { autoAlpha: 0, y: -40, duration: at(0.08) }, at(0.9));

  panels.forEach((p, i) => {
    const start = at(0.08 + i * step);
    const tilt = i % 2 ? 2.5 : -2.5;
    // panel bay vào từ dưới, xoay nghiêng rồi "đáp" thẳng lại
    tl.fromTo(
      p,
      { yPercent: 125, rotate: i % 2 ? 10 : -10, autoAlpha: 0 },
      { yPercent: 0, rotate: tilt, autoAlpha: 1, duration: at(step * 0.6), ease: "power3.out" },
      start
    );
    if (i < n - 1) {
      // khi panel kế bước vào, panel này lùi ra sau chồng giấy: nhỏ lại, dạt trái, tối đi
      tl.to(
        p,
        {
          scale: 0.9,
          xPercent: -7,
          yPercent: -6,
          rotate: tilt * 0.4,
          filter: "brightness(0.78)",
          duration: at(step * 0.6),
          ease: "power2.inOut",
        },
        at(0.08 + (i + 1) * step)
      );
    }
  });
  tl.to(panels, { autoAlpha: 0, y: -60, duration: at(0.08) }, at(0.9));
}

/** Phần 2 - Mục tiêu: các mốc thời gian xếp thành chồng thẻ, mỗi lần cuộn lật thêm một thẻ. */
export function Origin() {
  const t = useT();
  const ref = useChapterTimeline(1, build);

  return (
    <div ref={ref} className="chapter-ov">
      <div className="o-head absolute left-4 top-[4.8rem] w-[min(92vw,560px)] sm:left-[5vw] sm:top-[19vh] sm:w-[38vw]">
        <span className="cm-kicker">{t.about.eyebrow}</span>
        <h2 className="cm-title mt-4 text-[clamp(1.6rem,4.2vw,3.9rem)] text-comic-white [text-shadow:4px_4px_0_var(--cm-ink)]">
          {t.about.titleLines[0]}
          <br />
          <span className="text-comic-paper">{t.about.titleLines[1]}</span>
        </h2>
      </div>

      <div className="absolute bottom-[7vh] left-1/2 h-[min(56vh,500px)] w-[min(92vw,470px)] -translate-x-1/2 sm:bottom-auto sm:left-auto sm:right-[6vw] sm:top-[17vh] sm:h-[min(56vh,470px)] sm:w-[min(44vw,520px)] sm:translate-x-0">
        {t.timeline.map((item) => {
          const Icon = ICONS[item.icon] ?? Flag;
          return (
            <article
              key={`${item.year}-${item.title}`}
              className="o-panel cm-panel absolute inset-0 flex flex-col will-change-transform"
            >
              <div className="flex items-center justify-between bg-comic-red px-5 py-2 text-comic-white">
                <span className="font-comic text-5xl leading-none tracking-wide sm:text-6xl">
                  {item.year}
                </span>
                <Icon size={38} strokeWidth={2.4} />
              </div>
              <div className="cm-dots h-3 shrink-0 text-comic-ink/70" />
              <div className="flex flex-1 flex-col gap-2 overflow-hidden px-5 pb-5 pt-3">
                <h3 className="cm-title text-2xl sm:text-3xl">{item.title}</h3>
                <p className="text-base font-extrabold leading-snug sm:text-lg">{item.blurb}</p>
                <p className="mt-auto text-sm leading-relaxed text-comic-ink/80 sm:text-base">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
