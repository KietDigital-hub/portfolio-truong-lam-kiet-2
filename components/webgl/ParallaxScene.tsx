"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { PlaneGeometry, type Group, type ShaderMaterial } from "three";
import { gsap } from "@/lib/gsap";
import { measureRanges, rangeLength } from "@/lib/store";
import type { Art } from "@/lib/art";
import {
  createBackdropMaterial,
  createLayerMaterial,
  type BackdropOpts,
  type LayerMatOpts,
} from "./materials";
import { useMetrics, type Metrics } from "./metrics";

/**
 * Chuyển động của một lớp trong suốt CHƯƠNG (scrub theo thanh cuộn).
 * Mọi giá trị là "độ lệch so với vị trí ban đầu" tại thời điểm cuối chương.
 */
export type ScrollMotion = {
  /** dịch ngang/dọc, theo phân số màn hình (1 = nửa màn hình) */
  dx?: number;
  dy?: number;
  /** tiến về phía camera (đơn vị thế giới) - lớp càng gần camera thì trông càng "phóng" nhanh */
  dz?: number;
  /** xoay thêm (rad) quanh tâm lớp */
  rot?: number;
  /** hệ số phóng ở cuối */
  scale?: number;
  /** độ mờ [đầu, cuối] */
  fade?: [number, number];
  ease?: string;
  /** đoạn của chương (0..1) mà chuyển động diễn ra */
  range?: [number, number];
};

export type LayerSpec = LayerMatOpts & {
  /** khoá texture trong Art */
  key: string;
  /** độ sâu (âm = xa camera) */
  z: number;
  /** vị trí theo phân số màn hình: x ∈ [-1,1] trái→phải, y ∈ [-1,1] dưới→trên */
  x?: number;
  y?: number;
  /** chiều rộng theo đơn vị S (xem metrics.ts) */
  w?: number;
  /** chiều rộng theo phân số bề ngang viewport */
  ww?: number;
  /** chiều cao theo phân số bề dọc viewport */
  h?: number;
  rot?: number;
  flip?: boolean;
  /** y là cạnh DƯỚI của tranh (dùng cho chân trời, chân dung đứng sát đáy) */
  bottom?: boolean;
  scroll?: ScrollMotion;
};

type Anim = { group: Group; mat: ShaderMaterial };

/** Một hình vuông dùng chung cho mọi lớp: đổi kích thước bằng scale, không tạo geometry mới */
export const unitPlane = new PlaneGeometry(1, 1);

function LayerView({
  spec,
  art,
  m,
  order,
  register,
}: {
  spec: LayerSpec;
  art: Art;
  m: Metrics;
  order: number;
  register: (a: Anim | null) => void;
}) {
  const tex = art.tex[spec.key];
  const asp = art.aspect[spec.key];

  const material = useMemo(
    () =>
      createLayerMaterial(tex, asp, {
        tint: spec.tint,
        opacity: spec.opacity,
        mode: spec.mode,
        boil: spec.boil,
        seed: spec.seed ?? order * 1.7,
        dots: spec.dots,
      }),
    [tex, asp, spec, order]
  );
  useEffect(() => () => material.dispose(), [material]);

  let width: number;
  if (spec.ww !== undefined) width = spec.ww * m.W;
  else if (spec.h !== undefined) width = spec.h * m.H * asp;
  else width = (spec.w ?? 0.5) * m.S;

  const f = m.f(spec.z);
  const wW = width * f;
  const wH = wW / asp;
  const x = m.px(spec.x ?? 0, spec.z);
  const y = m.py(spec.y ?? 0, spec.z) + (spec.bottom ? wH / 2 : 0);

  return (
    // group ngoài: vị trí/xoay gốc do React quản lý (đổi khi resize)
    <group position={[x, y, spec.z]} rotation-z={spec.rot ?? 0}>
      {/* group trong: CHỈ GSAP chạm vào. Tách đôi để khi resize, gsap.revert() không ghi đè vị trí mới */}
      <group
        ref={(g) => {
          register(g ? { group: g, mat: material } : null);
        }}
      >
        <mesh
          geometry={unitPlane}
          material={material}
          scale={[spec.flip ? -wW : wW, wH, 1]}
          renderOrder={order}
          frustumCulled={false}
        />
      </group>
    </group>
  );
}

/** Nền toàn cảnh, đặt rất xa để luôn phủ kín và gần như không bị parallax */
function Backdrop({ opts, m }: { opts: BackdropOpts; m: Metrics }) {
  const material = useMemo(() => createBackdropMaterial(opts), [opts]);
  useEffect(() => () => material.dispose(), [material]);
  useEffect(() => {
    material.uniforms.uAspect.value = m.aspect;
  }, [material, m.aspect]);

  const z = -70;
  const f = m.f(z) * 1.12;
  return (
    <mesh
      geometry={unitPlane}
      material={material}
      position={[0, 0, z]}
      scale={[m.W * f, m.H * f, 1]}
      renderOrder={-1000}
      frustumCulled={false}
    />
  );
}

/** Ánh sáng cơ bản. Mỗi scene là một THREE.Scene riêng nên phải tự có đèn cho vật liệu cần sáng (toon). */
export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 8]} intensity={1.9} />
    </>
  );
}

type Props = {
  /** chỉ số chương - trỏ tới <section id="ch-{index}"> làm trigger */
  index: number;
  art: Art;
  layers: LayerSpec[];
  backdrop: BackdropOpts;
  /** vật thể tương tác (lọ mực, cổng, sticker...) đặt cùng hệ toạ độ */
  children?: ReactNode;
};

/**
 * MỘT CẢNH.
 *
 * 1. Dựng danh sách lớp 2D thành các mặt phẳng trong không gian 3D, mỗi lớp ở độ sâu z khác nhau.
 * 2. Tạo MỘT timeline GSAP gắn ScrollTrigger (scrub) lên <section> của chương: cuộn tới đâu,
 *    timeline chạy tới đó. Mỗi lớp được tween vị trí/xoay/phóng/độ mờ trong cùng timeline.
 * 3. Vì camera là phối cảnh, tween `z` của lớp GẦN tạo chuyển động ảnh lớn hơn nhiều so với lớp XA
 *    => độ sâu parallax "thật", không phải chỉ trượt các ảnh với tốc độ khác nhau.
 *
 * Scene này không tự render: Compositor chọn scene nào cần vẽ ở frame này (xem Compositor.tsx),
 * còn timeline vẫn được scrub liên tục nên khi được vẽ, nó đã ở đúng tiến độ.
 */
export function ParallaxScene({ index, art, layers, backdrop, children }: Props) {
  const m = useMetrics();
  const anims = useRef<(Anim | null)[]>([]);

  useEffect(() => {
    const trigger = document.getElementById(`ch-${index}`);
    if (!trigger) return;
    measureRanges();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger,
          start: "top top",
          // đoạn cuộn của chương = chiều cao section (chương cuối: tới hết trang)
          end: () => `+=${rangeLength(index)}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0); // cố định độ dài timeline = 1

      layers.forEach((spec, i) => {
        const a = anims.current[i];
        const s = spec.scroll;
        if (!a || !s) return;
        const [r0, r1] = s.range ?? [0, 1];
        const duration = Math.max(r1 - r0, 0.0001);
        const ease = s.ease ?? "none";

        tl.to(
          a.group.position,
          {
            x: m.px(s.dx ?? 0, spec.z),
            y: m.py(s.dy ?? 0, spec.z),
            z: s.dz ?? 0,
            duration,
            ease,
          },
          r0
        );
        if (s.rot) tl.to(a.group.rotation, { z: s.rot, duration, ease }, r0);
        if (s.scale && s.scale !== 1) {
          tl.to(a.group.scale, { x: s.scale, y: s.scale, duration, ease }, r0);
        }
        if (s.fade) {
          tl.fromTo(
            a.mat.uniforms.uOpacity,
            { value: s.fade[0] },
            { value: s.fade[1], duration, ease },
            r0
          );
        }
      });
    });

    return () => ctx.revert();
  }, [index, layers, m]);

  return (
    <>
      <SceneLights />
      <Backdrop opts={backdrop} m={m} />
      {layers.map((spec, i) => (
        <LayerView
          key={`${spec.key}-${i}`}
          spec={spec}
          art={art}
          m={m}
          order={i}
          register={(a) => {
            anims.current[i] = a;
          }}
        />
      ))}
      {children}
    </>
  );
}
