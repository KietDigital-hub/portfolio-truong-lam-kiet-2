/** Tag no-op để editor tô màu GLSL; trả về đúng chuỗi. */
export const glsl = (s: TemplateStringsArray, ...v: unknown[]) =>
  s.reduce((acc, part, i) => acc + part + (v[i] ?? ""), "");

/**
 * Bộ nhiễu dùng chung cho mọi shader.
 * - hash21: nhiễu trắng rẻ, không cần texture
 * - vnoise: value noise nội suy mượt (smoothstep) - "sóng" cơ bản
 * - fbm: cộng 5 tầng vnoise, mỗi tầng tần số x2, biên độ x0.5 => vân loang tự nhiên (mực, nước)
 */
export const NOISE = glsl`
float hash21(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++){
    v += a * vnoise(p);
    p = p * 2.02 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a){
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}
`;
