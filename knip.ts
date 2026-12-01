import type { KnipConfig } from "knip";

const config: KnipConfig = {
  $schema: "./node_modules/knip/schema.json",
  ignore: [
    /* ignore the patricktree-stack packages themselves, since they are not part of this monorepo */
    ".patricktree-stack/**",
    /* third-party skills vendored by the skills CLI; their example code is not part of this monorepo */
    ".agents/**",
  ],
  workspaces: {
    "packages/renderer-web": {
      /* every document branch renders a different document and therefore uses a different subset of
         this workspace. Treat all of `src` as entry points, so knip does not report the modules and
         dependencies that only some branches need. */
      entry: ["src/**/*.{ts,tsx}"],
      /* same reason: the resume needs no date formatting, the invoice and the letters do */
      ignoreDependencies: ["dayjs", "@pkerschbaum/ts-utils"],
    },
    ".": {
      /* Zizmor is an external validation tool installed through uvx, not a Node dependency */
      ignoreBinaries: ["uvx"],
      ignoreDependencies: [
        "husky",
        /* the TypeScript 7 binary is invoked by oxlint-tsgolint, not imported anywhere */
        "@typescript/native",
      ],
    },
  },
};

export default config;
