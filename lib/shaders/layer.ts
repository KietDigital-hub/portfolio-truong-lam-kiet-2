import { NOISE, glsl } from "./noise";

/**
 * Lớp tranh 2D (một mặt phẳng có texture) đặt trong không gian 3D.
 * Vertex shader gần như mặc định: phép chiếu phối cảnh của camera tạo ra độ sâu parallax.
 */
export const layerVertex = glsl`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/**
 * "Line boil": kỹ thuật của hoạt hình vẽ tay - mỗi ~8 fps nét vẽ rung nhẹ vì mỗi khung
 * người vẽ lại một chút khác đi. Ở đây ta xê dịch UV bằng một trường nhiễu được "gieo lại"
 * theo từng nhịp (floor(time * 8)), nên tranh tĩnh vẫn có cảm giác đang được vẽ sống.
 *
 * uMode = 0: tranh thường (nhân màu với uTint - tranh trắng-đen dùng để nhuộm đỏ/đen/be)
 * uMode = 1: chân dung "in riso" - 2 màu (đen + đỏ), lưới chấm halftone xoay 2 góc khác nhau
 */
export const layerFragment = glsl`
uniform sampler2D uMap;
uniform float uTime;
uniform float uOpacity;
uniform float uBoil;
uniform float uSeed;
uniform float uMode;
uniform float uAspect;
uniform float uDots;
uniform vec2 uTexel;
uniform vec3 uTint;
uniform vec3 uInk;
uniform vec3 uPaper;
uniform vec3 uRed;
varying vec2 vUv;

${NOISE}

void main(){
  float tick = floor(uTime * 8.0 + uSeed * 7.0);
  vec2 wob = vec2(
    vnoise(vUv * 12.0 + tick * 1.37 + uSeed),
    vnoise(vUv * 12.0 + 43.1 + tick * 2.11 + uSeed)
  ) - 0.5;
  vec2 uv = vUv + wob * uBoil;
  vec4 tex = texture2D(uMap, uv);

  if (uMode < 0.5) {
    gl_FragColor = vec4(tex.rgb * uTint, tex.a * uOpacity);
    return;
  }

  // ---- Chân dung kiểu in riso hai màu ----
  float a = tex.a;

  // viền mực: alpha tại điểm này trừ alpha nhỏ nhất của 4 điểm lân cận => >0 sát mép
  vec2 o = uTexel * 3.0;
  float an = min(
    min(texture2D(uMap, uv + vec2(o.x, 0.0)).a, texture2D(uMap, uv - vec2(o.x, 0.0)).a),
    min(texture2D(uMap, uv + vec2(0.0, o.y)).a, texture2D(uMap, uv - vec2(0.0, o.y)).a)
  );
  float edge = a - an;

  // độ sáng (tuyến tính -> gần với cảm nhận thị giác) => lượng mực cần in
  float luma = dot(tex.rgb, vec3(0.2126, 0.7152, 0.0722));
  float ink = 1.0 - smoothstep(0.0, 1.0, pow(luma, 0.45));

  // 2 lưới chấm halftone: đen (45°) cho vùng tối, đỏ (15°) cho vùng trung gian
  vec2 p = vUv * vec2(uAspect, 1.0) * uDots;
  float dk = length(fract(rot(0.785398) * p) - 0.5);
  float dr = length(fract(rot(0.261799) * p + 0.37) - 0.5);
  float kRad = sqrt(clamp(ink * 1.8 - 0.9, 0.0, 1.0)) * 0.6;
  float rRad = sqrt(clamp((ink - 0.15) * 1.6, 0.0, 1.0)) * 0.55;
  float black = 1.0 - smoothstep(kRad - 0.07, kRad + 0.07, dk);
  float red = 1.0 - smoothstep(rRad - 0.07, rRad + 0.07, dr);

  vec3 col = uPaper;
  col = mix(col, uRed, red);
  col = mix(col, uInk, black * step(0.02, kRad));
  col = mix(col, uInk, smoothstep(0.62, 0.78, ink));   // tóc, mắt: đen đặc
  col = mix(col, uInk, smoothstep(0.02, 0.28, edge));  // viền silhouette

  gl_FragColor = vec4(col, a * uOpacity);
}
`;

/**
 * Nền toàn cảnh: màu phẳng + (tuỳ chọn) tia truyện tranh toả ra từ một điểm + chấm halftone
 * đậm dần về một phía. Vẽ bằng công thức nên không tốn texture và sắc nét ở mọi độ phân giải.
 */
export const backdropFragment = glsl`
uniform float uTime;
uniform float uAspect;
uniform float uRays;
uniform float uDotScale;
uniform float uDotAmt;
uniform vec2 uCenter;
uniform vec2 uDotDir;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uDots;
varying vec2 vUv;

${NOISE}

void main(){
  vec3 col = uA;

  if (uRays > 0.5) {
    vec2 p = (vUv - uCenter) * vec2(uAspect, 1.0);
    float ang = atan(p.y, p.x) / 6.2831853 * uRays + uTime * 0.01;
    // mỗi tia lệch độ rộng một chút => như cắt tay chứ không đều tăm tắp
    float jitter = (hash21(vec2(floor(ang), 3.0)) - 0.5) * 0.3;
    float ray = step(0.5 + jitter, fract(ang));
    col = mix(uA, uB, ray);
  }

  if (uDotAmt > 0.0) {
    vec2 g = rot(0.7854) * (vUv * vec2(uAspect, 1.0) * uDotScale);
    float d = length(fract(g) - 0.5);
    float grad = clamp((dot(vUv - 0.5, uDotDir) + 0.5 - 0.35) * 2.2 * uDotAmt, 0.0, 1.0);
    float r = grad * 0.62;
    col = mix(col, uDots, 1.0 - smoothstep(r - 0.05, r + 0.05, d));
  }

  gl_FragColor = vec4(col, 1.0);
}
`;
