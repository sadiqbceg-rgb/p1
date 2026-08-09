import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

/**
 * eslint-config-next v16 ships native flat config, so it is spread directly —
 * no FlatCompat bridge (which cannot serialise the plugin graph these configs
 * now use).
 */
const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      // Supplied reference files — not part of the application source.
      "design/**",
    ],
  },
  ...coreWebVitals,
  ...typescript,
];

export default eslintConfig;
