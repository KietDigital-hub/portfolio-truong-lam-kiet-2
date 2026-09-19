import { NOISE, glsl } from "./noise";

/**
 * Tam giác/quad toàn màn hình: bỏ qua mọi ma trận, đưa thẳng toạ độ [-1,1] ra clip space
 * => luôn phủ kín màn hình bất kể camera đang ở đâu.
 */
export const compositeVertex = glsl`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * SHADER CHUYỂN CẢNH.
 *
 * Hai scene đã được vẽ vào hai render target (uA = cảnh hiện tại, uB = cảnh kế tiếp).
 * Ở đây ta không "hoà trộn" đơn thuần (cross-fade trông rất rẻ tiền) mà mỗi kiểu chuyển cảnh
 * là một "mặt nạ" m(uv) ∈ [0,1] có hình dạng riêng, cộng với việc bóp méo UV của cả hai ảnh
 * theo cùng một trường nhiễu để hai cảnh như bị cuốn vào nhau.
 *
 * Mọi mặt nạ đều dùng cùng một mẹo: so sánh một "đường mặt" f(uv) với ngưỡng thay đổi theo
 * tiến độ p. Vùng f < ngưỡng => cảnh B. Đường mặt càng nhiễu thì mép càng loang, và ta tô đúng
 * dải hẹp quanh mép bằng mực đen/đỏ để nó trông như nét bút chứ không phải hiệu ứng số.
 *
 * uKind: 0 = lỏng, 1 = mực loang, 2 = glitch, 3 = cổng xoáy
 */
export const compositeFragment = glsl`
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uProgress;
uniform float uKind;
uniform float uTime;
uniform float uHasB;
uniform vec2 uRes;
uniform vec2 uOrigin;
uniform vec2 uDir;
uniform vec3 uInk;
uniform vec3 uRed;
varying vec2 vUv;

${NOISE}

// kẹp UV để mép ảnh không bị kéo vệt khi bị méo
vec3 sA(vec2 uv){ return texture2D(uA, clamp(uv, 0.002, 0.998)).rgb; }
vec3 sB(vec2 uv){ return texture2D(uB, clamp(uv, 0.002, 0.998)).rgb; }

// ------------------------------------------------------------------ 0. LỎNG
vec3 liquid(vec2 uv, float p, vec2 asp){
  vec2 q = uv * asp * 2.4;
  float n1 = fbm(q + vec2(0.0, uTime * 0.18));
  float n2 = fbm(q * 1.6 + vec2(8.3, -uTime * 0.13));

  // đường mặt = vị trí dọc theo hướng quét + nhiễu => mép sóng lượn
  float axis = dot(uv - 0.5, uDir) + 0.5;
  float front = axis + (n1 - 0.5) * 0.7;
  float thr = mix(-0.35, 1.35, p);

  // độ méo mạnh nhất ở giữa quá trình (sin), về 0 ở hai đầu => vào/ra êm
  float bulge = sin(p * 3.14159265);
  vec2 off = (vec2(n1, n2) - 0.5) * 0.26 * bulge;
  vec3 a = sA(uv + off * p);
  vec3 b = sB(uv - off * (1.0 - p));

  float m = 1.0 - smoothstep(thr - 0.05, thr + 0.05, front);
  vec3 col = mix(a, b, m);

  // hai nét bút song song ở mép: một đen dày, một đỏ mảnh
  float rim = 1.0 - smoothstep(0.0, 0.045, abs(front - thr));
  float rim2 = 1.0 - smoothstep(0.0, 0.014, abs(front - thr + 0.075));
  col = mix(col, uInk, rim);
  col = mix(col, uRed, rim2 * 0.95);
  return col;
}

// ------------------------------------------------------------------ 1. MỰC LOANG
vec3 inkFlood(vec2 uv, float p, vec2 asp){
  vec2 d = (uv - uOrigin) * asp;
  float dist = length(d);

  float n = fbm(uv * asp * 3.2 + uTime * 0.08);
  float n2 = fbm(uv * asp * 11.0 - uTime * 0.05);
  // biên độ méo: 0 lúc đầu (vết mực tròn) -> lớn ở giữa -> 0 lúc cuối (phủ kín, không hở góc)
  float amp = smoothstep(0.0, 0.25, p) * (1.0 - smoothstep(0.8, 1.0, p));
  float irregular = ((n - 0.5) * 1.05 + (n2 - 0.5) * 0.18) * amp;

  float R = p * 2.2;
  float f = dist - R + irregular;          // f < 0: vùng đã bị mực tràn qua

  float band = 0.22 * smoothstep(0.0, 0.1, p);   // bề dày dải mực đen ở đầu sóng
  float inside = 1.0 - smoothstep(-0.015, 0.015, f);
  float inBand = smoothstep(-0.015, 0.015, f) * (1.0 - smoothstep(band - 0.02, band + 0.02, f));

  vec3 col = sA(uv);
  col = mix(col, uInk, inBand);
  col = mix(col, sB(uv), inside);

  // nét đỏ mảnh chạy trong dải mực như vệt phản quang
  float hl = 1.0 - smoothstep(0.0, 0.01, abs(f - band * 0.62));
  col = mix(col, uRed, hl * inBand * 0.9);
  return col;
}

// ------------------------------------------------------------------ 2. GLITCH
vec3 glitch(vec2 uv, float p){
  // cường độ méo: lớn nhất ở giữa
  float act = smoothstep(0.0, 0.2, p) * (1.0 - smoothstep(0.8, 1.0, p));
  float tick = floor(uTime * 14.0);
  float row = floor(uv.y * 34.0);

  float rnd = hash21(vec2(row, tick));
  float rnd2 = hash21(vec2(row, 91.7));   // ngưỡng lật sang B, ổn định theo hàng

  // dịch ngang từng lát + vài khối lớn
  float shift = (rnd - 0.5) * 0.4 * act * step(0.35, hash21(vec2(row + 3.0, tick)));
  vec2 g = vec2(uv.x + shift, uv.y);
  vec2 blk = floor(uv * vec2(9.0, 6.0));
  float br = hash21(blk + tick);
  g.x += (br - 0.5) * 0.12 * act * step(0.8, br);

  // tách kênh RGB
  float split = 0.025 * act;
  vec3 a = vec3(sA(g + vec2(split, 0.0)).r, sA(g).g, sA(g - vec2(split, 0.0)).b);
  vec3 b = vec3(sB(g + vec2(split, 0.0)).r, sB(g).g, sB(g - vec2(split, 0.0)).b);

  float t = p * 1.1 - 0.05;
  vec3 col = mix(a, b, step(rnd2, t));

  // hàng nào vừa lật thì loé đỏ
  float near = 1.0 - smoothstep(0.0, 0.06, abs(rnd2 - t));
  col = mix(col, uRed, near * 0.85 * act);

  // thỉnh thoảng một vạch bị đảo màu
  float inv = step(0.97, hash21(vec2(row, tick + 5.0))) * act;
  col = mix(col, vec3(1.0) - col, inv);
  return col;
}

// ------------------------------------------------------------------ 3. CỔNG XOÁY
vec3 portal(vec2 uv, float p, vec2 asp){
  vec2 d = (uv - uOrigin) * asp;
  float dist = length(d);

  // bán kính cổng tăng dần (mũ 1.35: mở chậm rồi bung nhanh)
  float R = pow(p, 1.35) * 2.3;
  float wob = (fbm(d * 3.0 + uTime * 0.5) - 0.5) * 0.08 * sin(p * 3.14159265);
  float rr = dist + wob;

  // cảnh cũ bị "vặn xoáy" quanh cổng: góc xoay giảm dần theo khoảng cách
  float twist = (1.0 - smoothstep(0.0, R + 0.6, dist)) * sin(p * 3.14159265) * 5.0;
  vec2 dn = (rot(twist) * d) / asp;
  vec3 a = sA(uOrigin + dn * (1.0 - 0.2 * p));

  // cảnh mới lao từ xa tới: bắt đầu thu nhỏ, phóng dần về kích thước thật
  vec3 b = sB(uOrigin + (uv - uOrigin) * mix(1.6, 1.0, p));

  float m = 1.0 - smoothstep(R - 0.012, R + 0.012, rr);
  vec3 col = mix(a, b, m);

  // hai vành ngoài cổng: đỏ rồi đen
  float ringRed = smoothstep(R - 0.01, R + 0.01, rr) * (1.0 - smoothstep(R + 0.06, R + 0.075, rr));
  float ringInk = smoothstep(R + 0.06, R + 0.075, rr) * (1.0 - smoothstep(R + 0.095, R + 0.11, rr));
  col = mix(col, uRed, ringRed);
  col = mix(col, uInk, ringInk);
  return col;
}

void main(){
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec3 col;

  if (uHasB < 0.5) {
    col = sA(vUv);
  } else if (uKind < 0.5) {
    col = liquid(vUv, uProgress, asp);
  } else if (uKind < 1.5) {
    col = inkFlood(vUv, uProgress, asp);
  } else if (uKind < 2.5) {
    col = glitch(vUv, uProgress);
  } else {
    col = portal(vUv, uProgress, asp);
  }

  // ---- Lớp hoàn thiện "giấy in" áp cho mọi khung hình ----
  // hạt giấy nhấp nháy 20 fps + tối nhẹ ở góc, để cả trang trông như in trên giấy
  float grain = hash21(gl_FragCoord.xy + floor(uTime * 20.0) * 17.0);
  col *= 0.955 + grain * 0.075;
  float vig = smoothstep(1.35, 0.35, length((vUv - 0.5) * vec2(asp.x * 0.62, 1.0)));
  col *= mix(0.84, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
  // các render target lưu màu tuyến tính; đổi sang sRGB đúng một lần ở bước cuối
  #include <colorspace_fragment>
}
`;
