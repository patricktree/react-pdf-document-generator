import { defineConfig } from "oxlint";

import { config as repoConfig } from "@document-generator/config-oxlint/oxlint-base.js";

export default defineConfig({
  extends: [repoConfig],
  rules: {
    /* Next.js compiles JSX with the automatic runtime, so `React` does not need to be in scope */
    "react/react-in-jsx-scope": "off",
  },
});
