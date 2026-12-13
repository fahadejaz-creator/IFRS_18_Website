// Code-quality rules used by "npm run lint". These are the standard Next.js rules.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Folders that are generated automatically and should not be checked.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
