import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Code WebGL sửa trực tiếp đối tượng three.js (uniform, vị trí, material...) mỗi frame trong
    // useFrame - đó là mô hình bắt buộc của R3F, không phải state React. Quy tắc `immutability`
    // của react-hooks coi đó là lỗi nên tắt riêng cho thư mục này.
    files: ["components/webgl/**/*.{ts,tsx}"],
    rules: { "react-hooks/immutability": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Script Node chạy tay (sinh CV, cắt ảnh) - CommonJS, không phải code của site.
    "scripts/**",
  ]),
]);

export default eslintConfig;
