"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Download, Mail, MessageCircle, Phone } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { CHAPTERS, LAST } from "@/lib/chapters";
import { LANGS, dictionaries, useT, type Lang } from "@/lib/i18n";
import { contact } from "@/lib/profile";
import { linkBio, socials } from "@/lib/socials";
import { useStory } from "@/lib/store";

const CV_FILES: Record<Lang, { pdf: string; image: string }> = {
  vi: { pdf: "/cv/CV-Truong-Lam-Kiet-VI.pdf", image: "/cv/cv-vi-page-1.png" },
  en: { pdf: "/cv/CV-Truong-Lam-Kiet-EN.pdf", image: "/cv/cv-en-page-1.png" },
};

/**
 * Phần 6 - LIÊN HỆ. Khác 5 phần trước (chữ ghim cố định), chương này là nội dung cuộn thật
 * đặt ngay trong luồng tài liệu, phía trên scene hoàng hôn. `plain` = bản dùng khi không có WebGL
 * (không cần hiện dần theo cuộn).
 */
export function Finale({ plain = false }: { plain?: boolean }) {
  const t = useT();
  const f = t.story.finale;
  const c = t.connect;
  const goTo = useStory((s) => s.goTo);
  const inner = useRef<HTMLDivElement>(null);

  // Nội dung hiện dần đúng lúc shader chuyển cảnh vừa xong
  useEffect(() => {
    const el = inner.current;
    if (plain || !el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 60 },
        {
          autoAlpha: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 30%", end: "top -5%", scrub: 0.4 },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [plain]);

  return (
    <section
      id={`ch-${LAST}`}
      className="relative"
      style={{ minHeight: plain ? undefined : `${CHAPTERS[LAST].vh}vh` }}
    >
      <div
        ref={inner}
        className="pointer-events-auto mx-auto flex max-w-6xl flex-col gap-24 px-5 pb-10 pt-[13vh] sm:px-8"
        style={plain ? undefined : { visibility: "hidden" }}
      >
        {/* ---- Tiêu đề ---- */}
        <header className="max-w-3xl">
          <span className="cm-kicker">{t.story.sections[LAST]}</span>
          <h2 className="cm-title mt-5 text-[clamp(3rem,9vw,8rem)] leading-[0.92]">
            {f.title}
            <br />
            <span className="text-comic-red [-webkit-text-stroke:3px_var(--cm-ink)]">{f.titleAccent}</span>
          </h2>
          {/* Email của mình, bấm để gửi thư */}
          <a
            href={`mailto:${contact.email}`}
            className="cm-caption mt-6 inline-flex max-w-full items-center gap-3 px-4 py-3 font-comic text-xl transition-transform hover:-translate-y-1 sm:text-3xl"
          >
            <Mail size={26} strokeWidth={3} className="shrink-0 text-comic-red" />
            <span className="min-w-0 break-all">{contact.email}</span>
          </a>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={linkBio.url} target="_blank" rel="noreferrer noopener" className="cm-btn cm-btn--paper">
              {linkBio.name} <ArrowUpRight size={20} strokeWidth={3} />
            </a>
          </div>
        </header>

        {/* ---- Kết nối ---- */}
        <div>
          <span className="cm-kicker">{c.eyebrow}</span>
          <h3 className="cm-title mt-4 text-[clamp(2rem,5vw,4rem)]">
            {c.titleBefore}
            <span className="text-comic-red">{c.titleAccent}</span>
          </h3>
          <p className="mt-2 max-w-xl text-base font-semibold">{c.description}</p>

          <a
            href={linkBio.url}
            target="_blank"
            rel="noreferrer noopener"
            className="cm-caption cm-caption--ink group mt-8 flex flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <span className="cm-chip !border-comic-paper !bg-comic-red !text-comic-white">{c.linkBioBadge}</span>
              <p className="cm-title mt-3 text-3xl sm:text-4xl">
                {c.linkBioTitle[0]} <span className="text-comic-red">{c.linkBioTitle[1]}</span>
              </p>
              <p className="mt-2 max-w-xl text-sm font-medium text-comic-paper/80">
                {c.linkBioText.replace("{count}", String(socials.length))}
              </p>
            </div>
            <span className="cm-btn shrink-0 self-start transition-transform group-hover:-translate-y-1 sm:self-center">
              {linkBio.handle} <ArrowUpRight size={20} strokeWidth={3} />
            </span>
          </a>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {socials.map((s, i) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${s.name} - ${s.handle}`}
                className="cm-caption group flex flex-col items-center gap-3 px-4 py-5 transition-transform hover:-translate-y-1.5"
                style={{ rotate: `${((i % 5) - 2) * 0.8}deg` }}
              >
                <span
                  className="flex size-14 items-center justify-center border-[3px] border-comic-ink transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ backgroundColor: s.hex }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-7"
                    fill={s.fg === "light" ? "#ffffff" : "#111111"}
                  >
                    <path d={s.path} />
                  </svg>
                </span>
                <span className="cm-title text-lg">{s.name}</span>
                <span className="-mt-2 max-w-full truncate text-xs font-semibold text-comic-ink/60">{s.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ---- CV ---- */}
        <div>
          <span className="cm-kicker">{t.cv.eyebrow}</span>
          <h3 className="cm-title mt-4 text-[clamp(2rem,5vw,4rem)]">
            {t.story.finale.cvTitle}
          </h3>
          <p className="mt-2 max-w-xl text-base font-semibold">{t.cv.description}</p>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {LANGS.map((code, i) => (
              <div key={code} className="flex flex-col items-start gap-5">
                <a
                  href={CV_FILES[code].pdf}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${t.cv.alt} - ${dictionaries[code].langName}`}
                  className="cm-panel block w-[min(78vw,340px)] transition-transform hover:-translate-y-2 hover:rotate-0"
                  style={{ rotate: i % 2 ? "2deg" : "-2deg" }}
                >
                  <Image
                    src={CV_FILES[code].image}
                    alt={`${t.cv.alt} (${dictionaries[code].langName})`}
                    width={1588}
                    height={2246}
                    sizes="340px"
                    className="h-auto w-full"
                  />
                </a>
                <a href={CV_FILES[code].pdf} download className="cm-btn">
                  <Download size={20} strokeWidth={3} /> {t.cv.download} · {dictionaries[code].langShort}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ---- Liên hệ ---- */}
        <div className="cm-caption cm-caption--red px-6 py-8 sm:px-10">
          <h3 className="cm-title text-[clamp(2rem,5vw,3.8rem)]">{t.cta.title}</h3>
          <p className="mt-2 max-w-2xl text-base font-semibold">{t.cta.text}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={`mailto:${contact.email}`} className="cm-btn cm-btn--paper">
              <Mail size={20} strokeWidth={3} /> {contact.email}
            </a>
            <a href={`tel:${contact.phone}`} className="cm-btn cm-btn--paper">
              <Phone size={20} strokeWidth={3} /> {contact.phone}
            </a>
            <a href={`https://zalo.me/${contact.zalo}`} target="_blank" rel="noreferrer noopener" className="cm-btn cm-btn--paper">
              <MessageCircle size={20} strokeWidth={3} /> Zalo
            </a>
          </div>
        </div>

        <footer className="flex flex-col items-start justify-between gap-5 border-t-[3px] border-comic-ink pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-bold">
            {t.profile.name} · {t.profile.roleShort} · {t.profile.school}
            <span className="block font-medium text-comic-ink/60">{t.footer.rights}</span>
          </p>
          {!plain && (
            <button type="button" onClick={() => goTo(0, 3)} className="cm-btn cm-btn--paper">
              <ArrowUp size={20} strokeWidth={3} /> {f.backToTop}
            </button>
          )}
        </footer>
      </div>
    </section>
  );
}
