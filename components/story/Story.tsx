"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { CHAPTERS, LAST } from "@/lib/chapters";
import { useStory } from "@/lib/store";
import { Cursor } from "./Cursor";
import { ExperienceModal } from "./ExperienceModal";
import { Hud } from "./Hud";
import { Loader } from "./Loader";
import { NoWebgl } from "./NoWebgl";
import { ScrollDriver } from "./ScrollDriver";
import { Tools } from "./chapters/Tools";
import { Finale } from "./chapters/Finale";
import { Experience } from "./chapters/Experience";
import { Origin } from "./chapters/Origin";
import { Prologue } from "./chapters/Prologue";
import { Project } from "./chapters/Project";

// Canvas WebGL chỉ chạy ở trình duyệt: tách chunk riêng (three + r3f ~ vài trăm KB)
// và không render phía server.
const Stage = dynamic(() => import("@/components/webgl/Stage"), { ssr: false });

function supportsWebGL2() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext(); // trả context ngay, đừng chiếm slot
    return true;
  } catch {
    return false;
  }
}

/**
 * GỐC CỦA TRẢI NGHIỆM. Ba lớp xếp chồng (dưới → trên):
 *
 *   z-0   Canvas WebGL cố định, phủ kín (Stage)
 *   z-10  <main>: các <section id="ch-i"> rỗng chỉ để CHIẾM CHIỀU CAO CUỘN + chương Kết (nội dung thật)
 *   z-20  lớp phủ chữ cố định của chương 1-5 (pointer-events: none nên chuột xuyên xuống canvas)
 *
 * Cuộn thật của trình duyệt (Lenis làm mượt) là "đồng hồ" duy nhất: scene WebGL, chữ DOM và
 * shader chuyển cảnh đều là hàm của vị trí cuộn.
 */
export function Story() {
  const webgl = useStory((s) => s.webgl);

  useEffect(() => {
    if (!supportsWebGL2()) useStory.getState().setWebgl(false);
  }, []);

  if (!webgl) {
    return (
      <>
        <Loader />
        <NoWebgl />
      </>
    );
  }

  return (
    <>
      <ScrollDriver />
      <Stage />
      <Loader />
      <Cursor />
      <Hud />
      <ExperienceModal />

      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        <Prologue />
        <Origin />
        <Tools />
        <Experience />
        <Project />
      </div>

      {/* pointer-events-none: các <section> rỗng này phủ kín màn hình nhưng KHÔNG được chắn chuột với canvas phía sau */}
      <main className="pointer-events-none relative z-10">
        {CHAPTERS.slice(0, LAST).map((c, i) => (
          <section key={c.id} id={`ch-${i}`} aria-hidden="true" style={{ height: `${c.vh}vh` }} />
        ))}
        <Finale />
      </main>
    </>
  );
}
