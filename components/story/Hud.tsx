"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { CHAPTERS } from "@/lib/chapters";
import { LANGS, dictionaries, useLanguage } from "@/lib/i18n";
import { frame, useStory } from "@/lib/store";

/**
 * Khung điều hướng cố định: logo, "chương 02/06", nút đổi ngôn ngữ, thanh tiến độ và
 * cột chấm nhảy chương. Chỉ re-render khi đổi chương (store.chapter) - thanh tiến độ
 * được cập nhật thẳng vào DOM bằng gsap.ticker, không qua React.
 */
export function Hud() {
  const { lang, setLang, t } = useLanguage();
  const chapter = useStory((s) => s.chapter);
  const goTo = useStory((s) => s.goTo);
  const bar = useRef<HTMLDivElement>(null);
  const names = t.story.sections;
  const total = String(CHAPTERS.length).padStart(2, "0");

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const tick = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      el.style.transform = `scaleX(${Math.min(1, frame.scroll / max)})`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6">
        <button
          type="button"
          onClick={() => goTo(0, 2.4)}
          className="cm-caption pointer-events-auto -rotate-2 px-3 py-1 font-comic text-xl uppercase tracking-wider !shadow-[4px_4px_0_var(--cm-red)] sm:text-2xl"
          aria-label={names[0]}
        >
          {t.profile.name.split(" ").pop()}
          <span className="text-comic-red">.</span>
        </button>

        <div className="cm-caption pointer-events-none hidden items-center gap-3 px-4 py-1.5 !shadow-[4px_4px_0_var(--cm-ink)] sm:flex">
          <span className="font-comic text-lg tracking-widest">
            {String(chapter + 1).padStart(2, "0")}
            <span className="text-comic-red"> / </span>
            {total}
          </span>
          <span className="h-5 w-[3px] bg-comic-ink" />
          <span className="font-comic text-lg uppercase tracking-[0.14em]">{names[chapter]}</span>
        </div>

        <div
          role="group"
          aria-label={t.nav.switchLabel}
          className="cm-caption pointer-events-auto flex items-center !shadow-[4px_4px_0_var(--cm-ink)]"
        >
          {LANGS.map((code) => {
            const active = code === lang;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => setLang(code)}
                className={`px-3 py-1 font-comic text-base tracking-widest transition-colors ${
                  active ? "bg-comic-red text-comic-white" : "hover:bg-comic-beige"
                }`}
              >
                {dictionaries[code].langShort}
              </button>
            );
          })}
        </div>
      </header>

      {/* Cột chấm nhảy chương */}
      <nav
        aria-label={t.story.menuLabel}
        className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex sm:right-6"
      >
        {CHAPTERS.map((c, i) => {
          const active = i === chapter;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i, 2.4)}
              aria-label={`${t.story.sectionWord} ${i + 1}: ${names[i]}`}
              aria-current={active ? "step" : undefined}
              className="group pointer-events-auto flex items-center gap-2"
            >
              <span
                className="cm-caption hidden whitespace-nowrap px-2 py-0.5 font-comic text-xs uppercase tracking-widest opacity-0 !shadow-[3px_3px_0_var(--cm-ink)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
              >
                {names[i]}
              </span>
              <span
                className={`block border-[3px] border-comic-ink transition-all ${
                  active ? "size-5 rotate-45 bg-comic-red" : "size-3.5 bg-comic-paper group-hover:bg-comic-red"
                }`}
              />
            </button>
          );
        })}
      </nav>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-2 bg-comic-ink/40">
        <div ref={bar} className="h-full origin-left bg-comic-red" style={{ transform: "scaleX(0)" }} />
      </div>
    </>
  );
}
