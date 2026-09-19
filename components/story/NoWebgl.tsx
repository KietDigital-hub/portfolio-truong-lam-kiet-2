"use client";

import { useT } from "@/lib/i18n";
import { Finale } from "./chapters/Finale";

/** Phương án dự phòng khi thiết bị không chạy được WebGL2: giữ nguyên nội dung liên hệ/CV, bỏ canvas. */
export function NoWebgl() {
  const t = useT();
  return (
    <div className="min-h-screen bg-comic-beige text-comic-ink">
      <div className="mx-auto max-w-3xl px-5 pb-6 pt-28 sm:px-8">
        <div className="cm-caption px-6 py-5">
          <h1 className="cm-title text-3xl">{t.story.noWebgl.title}</h1>
          <p className="mt-2 text-base font-semibold">{t.story.noWebgl.text}</p>
        </div>
      </div>
      <Finale plain />
    </div>
  );
}
