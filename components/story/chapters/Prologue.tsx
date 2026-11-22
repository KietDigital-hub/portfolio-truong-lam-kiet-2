"use client";

import { ArrowDown, Droplet } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useStory } from "@/lib/store";
import { useChapterTimeline, type Beat } from "../useChapterTimeline";

function build({ tl, at, q }: Beat) {
  // gợi ý "Scroll" biến mất ngay khi bắt đầu cuộn
  tl.to(q(".p-hint"), { autoAlpha: 0, y: -20, duration: at(0.05) }, at(0.03));
  // thông tin cá nhân trượt lên rồi tan trước khi gợi ý kéo lọ mực xuất hiện
  tl.to(q(".p-cap, .p-tag"), { autoAlpha: 0, y: -50, duration: at(0.12) }, at(0.36));
  tl.fromTo(
    q(".p-pour"),
    { autoAlpha: 0, y: 30, scale: 0.9 },
    { autoAlpha: 1, y: 0, scale: 1, duration: at(0.1), ease: "back.out(1.7)" },
    at(0.48)
  );
  tl.to(q(".p-pour"), { autoAlpha: 0, y: -20, duration: at(0.06) }, at(0.94));
}

/** Lớp chữ phần Giới thiệu: tên đã nằm trong scene WebGL; DOM giữ thẻ tên + ngày sinh, hồ sơ ngắn và gợi ý tương tác. */
export function Prologue() {
  const t = useT();
  const s = t.story.prologue;
  const triggerInk = useStory((st) => st.triggerInk);
  const ref = useChapterTimeline(0, build);

  return (
    <div ref={ref} className="chapter-ov" data-first="true">
      <div className="p-tag absolute left-4 top-[4.6rem] sm:left-8 sm:top-24">
        <span className="cm-kicker">
          {t.profile.name} · {t.profile.dob}
        </span>
      </div>

      {/* Điện thoại: đặt hồ sơ ở vùng trời giữa tên và chân dung; desktop: góc dưới trái */}
      <div className="p-cap absolute left-4 top-[36vh] w-[min(84vw,400px)] sm:bottom-[10vh] sm:left-8 sm:top-auto">
        <div className="cm-caption px-5 py-4">
          <h1 className="cm-title text-2xl sm:text-3xl">{t.profile.name}</h1>
          <p className="mt-2 inline-block bg-comic-red px-3 py-1 font-comic text-lg uppercase tracking-wider text-comic-white sm:text-xl">
            {s.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.profile.heroTags.map((tag) => (
              <span key={tag} className="cm-chip">
                {tag}
              </span>
            ))}
            <span className="cm-chip">{t.profile.location}</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-[3.2vh] flex justify-start pl-5 sm:justify-center sm:pl-0">
        <div className="p-hint flex flex-col items-center gap-1 font-comic text-sm uppercase tracking-[0.3em] text-comic-paper sm:text-comic-ink">
          {t.story.scroll}
          <ArrowDown size={20} strokeWidth={3} className="cm-bounce" />
        </div>
      </div>

      <div className="p-pour absolute right-3 bottom-[46vh] w-[min(74vw,290px)] sm:right-[9vw] sm:bottom-[54vh]">
        <div className="cm-caption cm-tail px-4 py-3">
          <p className="cm-title text-base sm:text-lg">{s.pourHint}</p>
          <button
            type="button"
            onClick={triggerInk}
            className="cm-hand mt-2 inline-flex items-center gap-1.5 text-base underline decoration-comic-red decoration-2 underline-offset-4 hover:text-comic-red"
          >
            <Droplet size={16} strokeWidth={2.6} />
            {s.pourButton}
          </button>
        </div>
      </div>
    </div>
  );
}
