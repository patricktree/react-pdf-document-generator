import { withWyw } from "@wyw-in-js/nextjs";
import url from "node:url";

/** @type {import("next").NextConfig} */
const nextConfig = {
  distDir: "dist",
  reactStrictMode: true,

  eslint: {
    dirs: ["."],
    ignoreDuringBuilds: true,
  },

  typescript: {
    tsconfigPath: "./tsconfig.next.json",
  },
};

export default withWyw(nextConfig, {
  loaderOptions: {
    configFile: url.fileURLToPath(
      import.meta.resolve("@patricktree-stack/config-wyw-in-js/wyw-in-js.config.cjs"),
    ),
    keepComments: true,
  },
});
