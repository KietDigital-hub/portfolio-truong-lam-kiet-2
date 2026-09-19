"use client";

import { Hourglass, Trophy } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useChapterTimeline, type Beat } from "../useChapterTimeline";

function build({ tl, at, q }: Beat) {
  // thẻ dự án bay vào từ xa (như trồi lên từ đường hầm), lùi lại khi thẻ thành tích tới
  tl.fromTo(
    q(".pr-card"),
    { autoAlpha: 0, scale: 0.55, rotate: -6 },
    { autoAlpha: 1, scale: 1, rotate: -1.5, duration: at(0.1), ease: "back.out(1.5)" },
    at(0.02)
  );
  tl.to(q(".pr-card"), { autoAlpha: 0, scale: 1.25, rotate: 4, y: -40, duration: at(0.08), ease: "power2.in" }, at(0.44));

  tl.fromTo(
    q(".pr-win"),
    { autoAlpha: 0, scale: 0.55, rotate: 6 },
    { autoAlpha: 1, scale: 1, rotate: 1.2, duration: at(0.1), ease: "back.out(1.5)" },
    at(0.52)
  );
  tl.to(q(".pr-win"), { autoAlpha: 0, scale: 1.2, y: -40, duration: at(0.06) }, at(0.94));
}

/** Phần 5 - Dự án: khung dự án AI (đang bổ sung) và thành tích, hiện giữa đường hầm mực. */
export function Project() {
  const t = useT();
  const p = t.aiProject;
  const w = t.achievement;
  const ref = useChapterTimeline(4, build);

  return (
    <div ref={ref} className="chapter-ov grid place-items-center px-3 pt-16">
      {/* Hai thẻ xếp chồng cùng một ô lưới => căn giữa mà không cần translate (tránh xung đột với transform của GSAP) */}
      {/* Thẻ dự án */}
      <article className="pr-card cm-panel col-start-1 row-start-1 grid w-[min(92vw,960px)] gap-0 sm:grid-cols-[1.05fr_1fr]">
        {/* Khung video giữ nguyên kích thước cũ, tạm thay bằng chỗ trống "đang bổ sung" */}
        <div className="relative flex aspect-video flex-col items-center justify-center gap-3 border-b-4 border-comic-ink bg-comic-ink px-6 text-center text-comic-paper sm:aspect-auto sm:min-h-[340px] sm:border-b-0 sm:border-r-4">
          <span className="cm-dots absolute inset-0 text-comic-paper/10" />
          <Hourglass size={46} strokeWidth={2.4} className="relative text-comic-red" />
          <p className="cm-title relative text-3xl sm:text-4xl">{t.story.project.placeholderTitle}</p>
          <p className="cm-hand relative text-2xl text-comic-paper/80">{t.story.project.placeholderText}</p>
        </div>

        <div className="flex flex-col gap-3 px-5 py-5">
          <span className="cm-kicker self-start">{p.eyebrow}</span>
          <h2 className="cm-title text-2xl sm:text-3xl">{p.title}</h2>
          <p className="text-sm font-extrabold uppercase tracking-wide text-comic-red">
            {p.channel} {p.channelSuffix}
          </p>
          <p className="text-sm leading-relaxed sm:text-[0.95rem]">{p.description}</p>
          <ul className="space-y-1.5 text-sm font-medium leading-snug">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span className="mt-1.5 block size-2 shrink-0 rotate-45 bg-comic-red" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
            {p.tags.map((tag) => (
              <span key={tag} className="cm-chip">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Thẻ thành tích */}
      <article className="pr-win cm-panel cm-caption--ink col-start-1 row-start-1 w-[min(92vw,820px)] !bg-comic-ink !text-comic-paper !shadow-[10px_10px_0_var(--cm-red)] !border-comic-paper">
        <div className="flex items-center justify-between gap-4 bg-comic-red px-5 py-2 text-comic-white">
          <span className="cm-kicker !border-comic-white !bg-comic-ink !shadow-[3px_3px_0_var(--cm-paper)]">
            {w.eyebrow}
          </span>
          <span className="font-comic text-3xl">{w.year}</span>
        </div>
        <div className="grid gap-5 px-5 py-5 sm:grid-cols-[auto_1fr] sm:gap-8 sm:px-8">
          <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:justify-center">
            <Trophy size={56} strokeWidth={2.2} className="text-comic-red" />
            <div>
              <p className="font-comic text-6xl leading-none text-comic-red sm:text-7xl">{w.badgeTop}</p>
              <p className="cm-title mt-1 text-sm tracking-widest">{w.badgeBottom}</p>
            </div>
          </div>
          <div>
            <h2 className="cm-title text-2xl sm:text-3xl">{w.heading}</h2>
            <p className="cm-hand mt-1 text-2xl text-comic-red">{w.title}</p>
            <ul className="mt-3 space-y-2.5 text-sm font-medium leading-snug sm:text-base">
              {w.points.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <span className="mt-1.5 block size-2.5 shrink-0 rotate-45 bg-comic-red" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
