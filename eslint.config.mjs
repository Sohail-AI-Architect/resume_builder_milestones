import ts from "typescript-eslint";

export default [
  { ignores: ["dist/**", "node_modules/**", "milestone[1-4]*/**"] },
  { files: ["**/*.{js,mjs,cjs}"], rules: {
      "no-unused-vars": "error", "no-unreachable": "error", "no-dupe-keys": "error",
      "no-cond-assign": "error", "no-constant-condition": "error", "no-eval": "error",
      "eqeqeq": "error", "no-unsafe-finally": "error"
  } },
  ...ts.configs.recommended,
];
