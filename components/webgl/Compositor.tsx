"use client";

import { Fragment, useEffect, useMemo } from "react";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import {
  HalfFloatType,
  Mesh,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
} from "three";
import { CHAPTERS, LAST } from "@/lib/chapters";
import { frame, transitionWindow, useStory } from "@/lib/store";
import { compositeFragment, compositeVertex } from "@/lib/shaders/composite";
import type { Art } from "@/lib/art";
import { shared } from "./materials";
import { SCENES } from "./scenes";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * TRÁI TIM HIỆU NĂNG: mỗi frame chỉ vẽ 1 scene (2 scene khi đang chuyển cảnh).
 *
 * Cách hoạt động:
 *  - Mỗi chương là một THREE.Scene riêng, gắn vào cây React bằng createPortal (nên vẫn dùng
 *    hook/context bình thường) nhưng KHÔNG nằm trong scene mặc định của R3F.
 *  - useFrame với priority = 1 báo cho R3F "tôi tự lo render", nó ngừng vẽ tự động.
 *  - Ta vẽ scene hiện tại vào render target A. Chỉ khi đang trong cửa sổ chuyển cảnh mới vẽ
 *    thêm scene kế tiếp vào B. Cuối cùng một quad toàn màn hình chạy shader chuyển cảnh, đọc A/B
 *    và ghi ra màn hình. 4 chương còn lại KHÔNG tốn GPU.
 */
export function Compositor({ art }: { art: Art }) {
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);

  const scenes = useMemo(() => SCENES.map(() => new Scene()), []);

  const targets = useMemo(
    () =>
      [0, 1].map(
        () =>
          new WebGLRenderTarget(4, 4, {
            // half-float: giữ màu tuyến tính chính xác, không bị banding ở vùng gradient
            type: HalfFloatType,
            // torus 3D (toon) cần depth buffer để tự che khuất đúng; các lớp 2D thì bỏ qua depth
            depthBuffer: true,
          })
      ),
    []
  );

  const { quadScene, material } = useMemo(() => {
    const material = new ShaderMaterial({
      vertexShader: compositeVertex,
      fragmentShader: compositeFragment,
      uniforms: {
        uA: { value: null },
        uB: { value: null },
        uProgress: { value: 0 },
        uKind: { value: 0 },
        uHasB: { value: 0 },
        uTime: shared.uTime,
        uRes: { value: new Vector2(1, 1) },
        uOrigin: { value: new Vector2(0.5, 0.5) },
        uDir: { value: new Vector2(0, -1) },
        uInk: shared.uInk,
        uRed: shared.uRed,
      },
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const quad = new Mesh(new PlaneGeometry(2, 2), material);
    quad.frustumCulled = false;
    const quadScene = new Scene();
    quadScene.add(quad);
    return { quadScene, material };
  }, []);

  // đổi cỡ khung => đổi cỡ render target theo đúng số pixel thật (đã nhân DPR)
  useEffect(() => {
    const w = Math.max(2, Math.floor(size.width * dpr));
    const h = Math.max(2, Math.floor(size.height * dpr));
    targets.forEach((t) => t.setSize(w, h));
    material.uniforms.uRes.value.set(w, h);
  }, [size.width, size.height, dpr, targets, material]);

  useEffect(
    () => () => {
      targets.forEach((t) => t.dispose());
      material.dispose();
    },
    [targets, material]
  );

  useFrame(({ gl, camera, clock }) => {
    shared.uTime.value = clock.elapsedTime;
    const ranges = frame.ranges;
    if (!ranges.length) return;
    const s = frame.scroll;

    // 1) chương hiện tại = chương cuối cùng đã bắt đầu
    let i = 0;
    for (let k = ranges.length - 1; k >= 0; k--) {
      if (s >= ranges[k].start - 1) {
        i = k;
        break;
      }
    }

    // 2) tiến độ chuyển cảnh t ∈ [0,1] nằm trong cửa sổ cuối chương i
    let t = 0;
    if (i < LAST) {
      const tw = transitionWindow(i);
      t = clamp01((s - (ranges[i + 1].start - tw)) / tw);
    }
    useStory.getState().setChapter(i);

    // 3) vẽ scene hiện tại (và scene kế nếu đang chuyển)
    const hasB = t > 0.0001;
    gl.setRenderTarget(targets[0]);
    gl.render(scenes[i], camera);
    if (hasB) {
      gl.setRenderTarget(targets[1]);
      gl.render(scenes[i + 1], camera);
    }
    gl.setRenderTarget(null);

    // 4) trộn ra màn hình bằng shader chuyển cảnh
    const cfg = CHAPTERS[i].out;
    const origin = frame.origins[i] ?? cfg?.origin ?? [0.5, 0.5];
    const dir = cfg?.dir ?? [0, -1];
    const u = material.uniforms;
    u.uA.value = targets[0].texture;
    u.uB.value = targets[1].texture;
    u.uHasB.value = hasB ? 1 : 0;
    u.uKind.value = cfg?.kind ?? 0;
    u.uProgress.value = easeInOut(t);
    u.uOrigin.value.set(origin[0], origin[1]);
    u.uDir.value.set(dir[0], dir[1]);
    gl.render(quadScene, camera);
  }, 1);

  return (
    <>
      {SCENES.map((SceneComponent, i) => (
        <Fragment key={CHAPTERS[i].id}>
          {createPortal(<SceneComponent art={art} />, scenes[i])}
        </Fragment>
      ))}
    </>
  );
}
