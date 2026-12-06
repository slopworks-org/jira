// SPDX-FileCopyrightText: 2026 The Fisher Slopworks Co
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    // The public barrel. `package.json` points `exports` at the built
    // `dist/index.js`, which does not exist before `bun run build`, so the
    // source it is built from is named directly. Its exports are the library's
    // API and are not reported as unused.
    "index.ts",
    // Co-located tests are roots of their own: an export that only a test
    // reaches is still reached.
    "src/**/*.test.ts",
  ],
  project: ["*.ts", "src/**/*.ts"],
  // `bun fmt` is a built-in Bun 1.4 subcommand not yet in knip's Bun command list.
  ignoreBinaries: ["fmt"],
};

export default config;
