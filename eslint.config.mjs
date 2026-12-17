import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import firebaseRulesPlugin from "@firebase/eslint-plugin-security-rules";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  firebaseRulesPlugin.configs["flat/recommended"],
  {
    // This is a static template conversion:
    // - plain <img> tags are used intentionally (content copied verbatim
    //   from the HTML template);
    // - the original copy contains apostrophes that are fine in JSX text.
    rules: {
      "@next/next/no-img-element": "off",
      "react/no-unescaped-entities": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored assets from the original template (minified jQuery plugins,
    // compiled CSS, images) are not source code and are not linted.
    "public/assets/**",
  ]),
]);

export default eslintConfig;
