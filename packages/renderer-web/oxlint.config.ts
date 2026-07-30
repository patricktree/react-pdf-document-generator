import { config as baseConfig } from "@patricktree-stack/config-oxlint/oxlint-base.js";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [baseConfig],
  rules: {
    /* Next.js compiles JSX with the automatic runtime, so `React` does not need to be in scope */
    "react/react-in-jsx-scope": "off",
  },
});
