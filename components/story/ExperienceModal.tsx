"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, X } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useStory } from "@/lib/store";

/** "7 new articles / week" → { value: 7, label: "new articles / week" } */
function splitKpi(text: string) {
  const m = text.match(/^(\d+)\s*(.*)$/);
  return m ? { value: m[1], label: m[2] } : { value: "", label: text };
}

/**
 * Khung chi tiết "mình đã làm gì" - mở khi bấm vào cánh cổng (hoặc nút) ở phần Kinh nghiệm.
 *
 * Người đọc điều khiển hoàn toàn: tab, nút Trước/Tiếp hoặc phím ←/→; Esc, nút X hoặc bấm nền để đóng.
 * Mở ra thì Lenis bị khoá (store.openExperience) nên trang phía sau không trôi; đóng lại là cuộn tiếp.
 * Panel chỉ được mount khi đang mở => mỗi lần mở đều bắt đầu lại từ mục đầu, không cần reset state.
 */
export function ExperienceModal() {
  const open = useStory((s) => s.expOpen);
  return open ? <Panel /> : null;
}

function Panel() {
  const t = useT();
  const e = t.experience;
  const x = t.story.experience;
  const close = useStory((s) => s.closeExperience);
  const [step, setStep] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const tabs = [x.tabKpi, ...e.groups.map((g) => `${g.index} ${g.title}`), x.tabTakeaway];
  const last = tabs.length - 1;
  const kpis = e.kpis.map(splitKpi);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowRight") setStep((s) => Math.min(last, s + 1));
      else if (ev.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [close, last]);

  const group = step >= 1 && step <= e.groups.length ? e.groups[step - 1] : null;

  return (
    <div
      className="cm-pop-bg fixed inset-0 z-[70] flex items-center justify-center bg-comic-ink/85 p-3 sm:p-8"
      onClick={close}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={x.dialogLabel}
        data-lenis-prevent
        onClick={(ev) => ev.stopPropagation()}
        className="cm-panel cm-pop flex max-h-[92vh] w-[min(96vw,980px)] flex-col"
      >
        {/* Đầu khung */}
        <div className="flex items-center justify-between gap-3 bg-comic-red px-4 py-3 text-comic-white sm:px-6">
          <div className="min-w-0">
            <p className="cm-title truncate text-xl sm:text-3xl">
              {e.role} <span className="opacity-80">@ {e.company}</span>
            </p>
            <p className="text-xs font-bold uppercase tracking-widest opacity-90">
              {e.period} · {e.status}
            </p>
          </div>
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            aria-label={x.close}
            className="flex size-10 shrink-0 items-center justify-center border-[3px] border-comic-ink bg-comic-paper text-comic-ink shadow-[3px_3px_0_var(--cm-ink)] transition-transform hover:-translate-y-0.5"
          >
            <X size={22} strokeWidth={3.2} />
          </button>
        </div>

        {/* Tab */}
        <div role="tablist" className="flex gap-2 overflow-x-auto border-b-4 border-comic-ink px-3 py-3 sm:px-5">
          {tabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={i === step}
              onClick={() => setStep(i)}
              className={`shrink-0 border-[3px] border-comic-ink px-3 py-1 font-comic text-sm uppercase tracking-wider transition-colors sm:text-base ${
                i === step ? "bg-comic-red text-comic-white" : "bg-comic-beige hover:bg-comic-paper"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Nội dung */}
        <div role="tabpanel" className="min-h-[320px] flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-6">
          {step === 0 && (
            <div>
              <h3 className="cm-title text-2xl sm:text-4xl">{e.kpiLabel}</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {kpis.map((k) => (
                  <div key={k.label} className="cm-caption flex items-center gap-4 px-4 py-4 sm:flex-col sm:items-start sm:gap-2">
                    <span className="font-comic text-6xl leading-none text-comic-red sm:text-7xl">{k.value}</span>
                    <span className="cm-title text-lg sm:text-xl">{k.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {group && (
            <div className="grid gap-5 sm:grid-cols-[1fr_1.2fr]">
              <div className="relative h-40 overflow-hidden border-[3px] border-comic-ink bg-comic-ink sm:h-auto sm:min-h-[260px]">
                <Image
                  src={group.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 380px, 92vw"
                  className="object-cover [filter:grayscale(1)_contrast(1.25)] mix-blend-luminosity"
                />
                <span className="absolute left-3 top-3 bg-comic-red px-3 py-0.5 font-comic text-2xl text-comic-white">
                  {group.index}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="cm-title text-2xl sm:text-4xl">{group.title}</h3>
                <ul className="space-y-3">
                  {group.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-base font-medium leading-snug">
                      <CheckCircle2 size={20} strokeWidth={2.6} className="mt-0.5 shrink-0 text-comic-red" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span key={tag} className="cm-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === last && (
            <div className="cm-caption cm-caption--ink px-5 py-6 sm:px-8 sm:py-8">
              <p className="font-comic text-sm uppercase tracking-[0.2em] text-comic-red">{e.takeawayLabel}</p>
              <p className="mt-3 text-lg font-semibold leading-snug sm:text-2xl">{e.takeaway}</p>
            </div>
          )}
        </div>

        {/* Điều hướng */}
        <div className="flex items-center justify-between gap-3 border-t-4 border-comic-ink px-4 py-3 sm:px-6">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="cm-btn cm-btn--paper disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft size={18} strokeWidth={3} /> <span className="hidden sm:inline">{x.prev}</span>
          </button>
          <span className="font-comic text-lg tracking-widest">
            {step + 1} <span className="text-comic-red">/</span> {tabs.length}
          </span>
          <button
            type="button"
            disabled={step === last}
            onClick={() => setStep((s) => Math.min(last, s + 1))}
            className="cm-btn disabled:pointer-events-none disabled:opacity-40"
          >
            <span className="hidden sm:inline">{x.next}</span> <ArrowRight size={18} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}
