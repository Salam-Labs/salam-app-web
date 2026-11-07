import astro from "eslint-plugin-astro";

export default [
  {
    ignores: [
      "dist/**",
      ".astro/**",
      ".vercel/**",
      "node_modules/**",
      "*.config.mjs",
      "*.config.cjs",
      "*.prettierrc.js",
      "**/*.jsx",
    ],
  },
  ...astro.configs["flat/recommended"],
];
