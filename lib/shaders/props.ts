import { NOISE, glsl } from "./noise";

export const propVertex = glsl`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/**
 * Dòng mực rót từ miệng lọ. Mặt phẳng đứng: v=1 là miệng, v=0 là đáy.
 * uGrow kéo "đầu dòng" từ trên xuống dưới; thân dòng gợn sóng bằng 2 sin lệch tần số.
 */
export const streamFragment = glsl`
uniform float uTime;
uniform float uGrow;
uniform float uAlpha;
uniform vec3 uInk;
uniform vec3 uPaper;
varying vec2 vUv;

void main(){
  float y = vUv.y;
  float head = 1.0 - clamp(uGrow, 0.0, 1.0);

  float wobble = sin(y * 38.0 - uTime * 16.0) * 0.018 + sin(y * 17.0 - uTime * 9.0) * 0.02;
  float w = 0.15 + wobble * 0.8 + (1.0 - y) * 0.03;
  float d = abs(vUv.x - 0.5 + wobble * 0.6);

  float body = 1.0 - smoothstep(w - 0.02, w, d);
  // chỉ hiện phần dòng chảy đã "rơi tới" (từ miệng xuống tới đầu dòng)
  float tip = smoothstep(head - 0.015, head + 0.015, y);
  float alpha = body * tip * uAlpha;

  float hl = (1.0 - smoothstep(0.0, 0.022, abs(vUv.x - 0.5 + 0.055))) * 0.7;
  vec3 col = mix(uInk, uPaper, hl * body);
  gl_FragColor = vec4(col, alpha);
}
`;

/**
 * Cánh cổng: xoắn ốc logarit chia 3 dải mực - đỏ - giấy, mép cứng kiểu in.
 * uOpen (0..1) làm xoáy quay nhanh và lỗ đen ở tâm nở rộng khi người dùng bấm vào.
 */
export const portalFragment = glsl`
uniform float uTime;
uniform float uOpen;
uniform float uHover;
uniform vec3 uInk;
uniform vec3 uRed;
uniform vec3 uPaper;
varying vec2 vUv;

${NOISE}

void main(){
  vec2 p = vUv - 0.5;
  float r = length(p) * 2.0;
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  float t = uTime * (0.6 + uOpen * 3.0 + uHover * 0.6);

  // xoắn ốc logarit: góc + log(bán kính) => các nhánh cuộn vào tâm
  float spiral = ang / 6.2831853 * 3.0 + log(r + 0.03) * 1.9 - t * 0.35;
  // nhiễu theo toạ độ Descartes (KHÔNG theo góc atan): nhiễu theo góc bị nhảy ở nhát cắt ±π => vệt ngang
  float wob = (fbm(p * 5.0 + vec2(t * 0.15, -t * 0.2)) - 0.5) * 0.35;
  float bands = fract(spiral + wob);

  vec3 col = mix(uInk, uRed, smoothstep(0.30, 0.36, bands));
  col = mix(col, uPaper, smoothstep(0.63, 0.69, bands));

  // lỗ đen ở tâm + viền mực ngoài cùng
  col = mix(col, uInk, 1.0 - smoothstep(0.0, 0.16 + 0.1 * uOpen, r));
  col = mix(col, uInk, smoothstep(0.9, 0.93, r));

  float alpha = 1.0 - smoothstep(0.985, 1.0, r);
  gl_FragColor = vec4(col, alpha);
}
`;
