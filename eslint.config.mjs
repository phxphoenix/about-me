import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    ".sdlc/**",
    "playwright-report/**",
    "test-results/**",
  ]),
  {
    rules: {
      // Next config uses images.unoptimized: true for static local plates and exact lightbox zoom sizing
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
