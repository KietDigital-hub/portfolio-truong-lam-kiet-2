import { useMemo } from "react";
import { useThree } from "@react-three/fiber";

/** Camera cố định cách gốc toạ độ 12 đơn vị; mọi "độ sâu" đều tính so với con số này. */
export const CAM_Z = 12;
export const FOV = 38;

/**
 * Chuyển toạ độ theo MÀN HÌNH (phân số) sang toạ độ thế giới.
 *
 * Bài toán: muốn đặt một lớp ở độ sâu z (để có parallax) nhưng nhìn trên màn hình vẫn nằm
 * đúng chỗ và đúng cỡ như thiết kế. Vật ở xa (z âm) trông nhỏ đi theo tỉ lệ (CAM_Z - z)/CAM_Z,
 * nên ta phóng nó lên đúng tỉ lệ đó (f) trước => vị trí/kích thước ban đầu trên màn hình không
 * đổi, nhưng khi camera lắc hoặc lớp trôi theo z thì các lớp dịch chuyển với tốc độ khác nhau.
 */
export function computeMetrics(width: number, height: number) {
  const aspect = width / Math.max(height, 1);
  /** chiều cao thế giới nhìn thấy tại z = 0 */
  const H = 2 * CAM_Z * Math.tan((FOV * Math.PI) / 360);
  const W = H * aspect;
  /** "đơn vị" kích thước: bám chiều rộng trên màn hình dọc, bám chiều cao trên màn hình ngang */
  const S = Math.min(W, H * 1.35);
  const f = (z: number) => (CAM_Z - z) / CAM_Z;
  return {
    aspect,
    W,
    H,
    S,
    f,
    /** x ∈ [-1,1] (mép trái..phải) → thế giới tại độ sâu z */
    px: (x: number, z: number) => x * (W / 2) * f(z),
    /** y ∈ [-1,1] (đáy..đỉnh) → thế giới tại độ sâu z */
    py: (y: number, z: number) => y * (H / 2) * f(z),
    /** ngược lại: thế giới → phân số màn hình */
    sx: (x: number, z: number) => x / ((W / 2) * f(z)),
    sy: (y: number, z: number) => y / ((H / 2) * f(z)),
  };
}

export type Metrics = ReturnType<typeof computeMetrics>;

export function useMetrics(): Metrics {
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  return useMemo(() => computeMetrics(width, height), [width, height]);
}
