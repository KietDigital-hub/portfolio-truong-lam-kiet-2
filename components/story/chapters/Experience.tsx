"use client";

import { ArrowUpRight, Eye } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useStory } from "@/lib/store";
import { useChapterTimeline, type Beat } from "../useChapterTimeline";

function build({ tl, at, q }: Beat) {
  tl.fromTo(q(".e-role"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: at(0.08), ease: "power3.out" }, 0);
  // mũi tên chỉ dẫn bật lên ngay sau khi vai trò hiện, và ở lại tới hết phần
  tl.fromTo(
    q(".e-hint"),
    { autoAlpha: 0, scale: 0.8 },
    { autoAlpha: 1, scale: 1, duration: at(0.08), ease: "back.out(1.7)" },
    at(0.06)
  );
  tl.to(q(".e-role, .e-hint"), { autoAlpha: 0, duration: at(0.06) }, at(0.94));
}

/**
 * Mũi tên vẽ tay kiểu nhãn dán: viền mực dày + lõi giấy => thấy rõ trên cả nền đen, đỏ lẫn be.
 * Mặc định chỉ XUỐNG; desktop xoay 180° để chỉ lên cổng.
 */
function HandArrow() {
  const shaft = "M22 5 C 10 20, 34 34, 22 54";
  const head = "M8 40 L22 58 L36 40";
  return (
    <svg viewBox="0 0 44 64" fill="none" className="h-16 w-11" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g stroke="#0b0b0b" strokeWidth="13">
        <path d={shaft} />
        <path d={head} />
      </g>
      <g stroke="#f4ecd8" strokeWidth="6">
        <path d={shaft} />
        <path d={head} />
      </g>
    </svg>
  );
}

/**
 * Phần 4 - Kinh nghiệm. Chỉ hiện tóm tắt vai trò; chi tiết "mình đã làm gì" nằm trong khung mở
 * bằng cách bấm vào vòng xoáy (hoặc nút) - người đọc tự lật từng mục theo nhịp của mình thay vì cuộn qua.
 * Mũi tên + nhãn chỉ rõ chỗ cần bấm.
 */
export function Experience() {
  const t = useT();
  const e = t.experience;
  const x = t.story.experience;
  const openExperience = useStory((s) => s.openExperience);
  const ref = useChapterTimeline(2, build);

  return (
    <div ref={ref} className="chapter-ov">
      <div className="e-role absolute left-4 top-[4.8rem] w-[min(92vw,600px)] sm:left-[5vw] sm:top-[20vh] sm:w-[44vw]">
        <span className="cm-kicker">{t.story.sections[2]}</span>
        <h2 className="cm-title mt-4 text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] text-comic-ink">{e.role}</h2>
        <a
          href={e.companyUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="cm-title mt-3 inline-flex items-center gap-2 border-[3px] border-comic-ink bg-comic-red px-3 py-0.5 text-[clamp(1.4rem,3.2vw,2.6rem)] text-comic-white shadow-[5px_5px_0_var(--cm-ink)] transition-transform hover:-translate-y-0.5"
        >
          @ {e.company} <ArrowUpRight size={28} strokeWidth={3} />
        </a>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="cm-chip">{e.period}</span>
          <span className="-rotate-3 border-[3px] border-comic-red bg-comic-paper px-3 py-0.5 font-comic text-lg uppercase tracking-widest text-comic-red">
            {e.status}
          </span>
        </div>
        <button type="button" onClick={openExperience} className="cm-btn mt-6">
          <Eye size={20} strokeWidth={3} /> {x.openButton}
        </button>
      </div>

      {/* Mũi tên + nhãn chỉ vào cánh cổng. Khối bao ngoài chỉ để định vị (GSAP không chạm vào). */}
      <div className="absolute left-1/2 top-[52vh] -translate-x-1/2 sm:left-[76vw] sm:top-[82vh]">
        <div className="e-hint flex flex-col items-center gap-1 sm:flex-col-reverse">
          <div className="cm-caption cm-caption--red whitespace-nowrap px-4 py-2 font-comic text-base uppercase tracking-wider sm:text-lg">
            {x.openHint}
          </div>
          <span className="block sm:rotate-180">
            <span className="cm-bounce block">
              <HandArrow />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
