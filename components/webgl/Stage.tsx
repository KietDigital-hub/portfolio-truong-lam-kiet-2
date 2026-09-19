"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { PALETTE } from "@/lib/chapters";
import { createArt, disposeArt, makeTitleTexture, type Art } from "@/lib/art";
import { useStory } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { CAM_Z, FOV } from "./metrics";
import { CameraRig } from "./CameraRig";
import { Compositor } from "./Compositor";

const MAX_DPR = 1.75;
const deviceDpr = () => Math.min(window.devicePixelRatio || 1, MAX_DPR);

/**
 * Màn ngang: cả tên trên MỘT dòng cho chữ trải hết bề ngang.
 * Màn dọc (điện thoại): "TRƯƠNG LÂM" / "KIỆT" hai dòng để chữ không bị bé tí.
 */
function nameLines(name: string, wide: boolean) {
  const words = name.trim().toLocaleUpperCase().split(/\s+/);
  if (wide || words.length < 2) return [words.join(" ")];
  return [words.slice(0, -1).join(" "), words[words.length - 1]];
}

/**
 * CANVAS CHÍNH - một <Canvas> duy nhất, cố định phủ toàn màn hình phía sau chữ.
 *
 * Quyết định hiệu năng (đọc kèm Compositor.tsx):
 *  - antialias TẮT + stencil TẮT: ta vẽ vào render target rồi mới ra màn hình, MSAA của
 *    framebuffer mặc định vô nghĩa, còn tranh phẳng không cần khử răng cưa hình học.
 *  - dpr giới hạn 1.75 (retina 3x sẽ tốn gấp 9 lần pixel mà mắt không phân biệt được với truyện tranh)
 *    và <PerformanceMonitor> tự hạ về 1 khi FPS tụt, nâng lại khi ổn định.
 *  - `flat`: tắt tone mapping, giữ đúng màu bảng màu đã chọn.
 *  - Ánh sáng: mỗi scene là THREE.Scene riêng nên có cặp đèn riêng (SceneLights trong
 *    ParallaxScene) - đèn đặt ở đây sẽ không chiếu tới các scene đó.
 *  - Camera: phối cảnh cố định ở z=12, CameraRig chỉ dịch nhẹ theo con trỏ để có parallax.
 */
export default function Stage() {
  const t = useT();
  const [base, setBase] = useState<Art | null>(null);
  const [dpr, setDpr] = useState(deviceDpr);
  const [wide, setWide] = useState(() => window.matchMedia("(min-aspect-ratio: 23/20)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(min-aspect-ratio: 23/20)");
    const onChange = () => setWide(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Vẽ toàn bộ texture một lần khi mount
  useEffect(() => {
    let alive = true;
    createArt()
      .then((a) => {
        if (alive) setBase(a);
        else disposeArt(a);
      })
      .catch((err) => {
        console.error(err);
        useStory.getState().setWebgl(false);
      });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => () => (base ? disposeArt(base) : undefined), [base]);

  // Tiêu đề khổng lồ vẽ lại khi đổi ngôn ngữ (dấu tiếng Việt khác tiếng Anh)
  const lines = nameLines(t.profile.name, wide);
  const lineKey = lines.join("|");
  const title = useMemo(
    () => (base ? makeTitleTexture(lineKey.split("|")) : null),
    [base, lineKey]
  );
  useEffect(() => () => title?.texture.dispose(), [title]);

  const art = useMemo<Art | null>(
    () =>
      base && title
        ? {
            ...base,
            tex: { ...base.tex, title: title.texture },
            aspect: { ...base.aspect, title: title.aspect },
          }
        : null,
    [base, title]
  );

  // Báo "sẵn sàng" sau 2 frame để loader chỉ tan khi khung hình đầu đã thực sự được vẽ
  const hasArt = art !== null;
  useEffect(() => {
    if (!hasArt) return;
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => useStory.getState().setReady(true));
    });
    return () => cancelAnimationFrame(id);
  }, [hasArt]);

  return (
    <div className="fixed inset-0 z-0" style={{ touchAction: "pan-y" }} aria-hidden="true">
      {art && (
        <Canvas
          dpr={dpr}
          flat
          frameloop="always"
          gl={{ antialias: false, alpha: false, stencil: false, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 400 }}
          onCreated={({ gl }) => gl.setClearColor(PALETTE.ink)}
        >
          <PerformanceMonitor
            flipflops={3}
            onDecline={() => setDpr(1)}
            onIncline={() => setDpr(deviceDpr())}
            onFallback={() => setDpr(1)}
          />
          <CameraRig />
          <Compositor art={art} />
        </Canvas>
      )}
    </div>
  );
}
