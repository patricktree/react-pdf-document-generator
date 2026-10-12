import { withWyw } from "@wyw-in-js/nextjs";
import url from "node:url";

/** @type {import("next").NextConfig} */
const nextConfig = {
  distDir: "dist",
  reactStrictMode: true,
  /* do not let `next dev` generate an AGENTS.md when it detects an AI coding agent */
  agentRules: false,

  typescript: {
    tsconfigPath: "./tsconfig.next.json",
  },
};

const wywLoaderOptions = {
  configFile: url.fileURLToPath(
    import.meta.resolve("@patricktree-stack/config-wyw-in-js/wyw-in-js.config.cjs"),
  ),
  keepComments: true,
};

export default withWyw(nextConfig, {
  /* used by the webpack pipeline (`next build`, `next dev --webpack`) */
  loaderOptions: wywLoaderOptions,
  /* used by the Turbopack pipeline (`next dev`) */
  turbopackLoaderOptions: wywLoaderOptions,
});
