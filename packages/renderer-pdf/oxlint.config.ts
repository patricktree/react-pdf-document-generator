import { defineConfig } from "oxlint";

import { config as repoConfig } from "@document-generator/config-oxlint/oxlint-base.js";

export default defineConfig({ extends: [repoConfig] });
