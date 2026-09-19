"use client";

import { useFrame } from "@react-three/fiber";
import { frame } from "@/lib/store";

const damp = (from: number, to: number, lambda: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-lambda * dt));

/**
 * Camera "thở" theo con trỏ + rung nhẹ khi cuộn nhanh.
 *
 * Camera dịch ngang/dọc vài phần trăm nhưng luôn nhìn về gốc toạ độ; vì các lớp nằm ở
 * độ sâu khác nhau nên lớp gần bị "trượt" nhiều hơn lớp xa - chính là parallax theo chuột.
 * Dùng damp (lò xo mũ) thay vì gán thẳng để chuyển động có quán tính, không giật.
 */
export function CameraRig() {
  useFrame(({ camera, clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const t = clock.elapsedTime;

    const tx = frame.pointer.x * 0.5 + Math.sin(t * 0.4) * 0.08;
    const ty = frame.pointer.y * 0.3 + Math.cos(t * 0.33) * 0.05;
    camera.position.x = damp(camera.position.x, tx, 3, dt);
    camera.position.y = damp(camera.position.y, ty, 3, dt);
    camera.lookAt(0, 0, 0);

    // cuộn càng nhanh, camera nghiêng càng nhiều (giới hạn ±1.7°)
    const roll = Math.max(-0.03, Math.min(0.03, frame.velocity * 0.00002));
    camera.rotateZ(roll);
  });
  return null;
}
