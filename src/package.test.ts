// SPDX-FileCopyrightText: 2026 The Fisher Slopworks Co
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

interface PackageManifest {
  license?: unknown;
  dependencies?: Record<string, unknown>;
}

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as PackageManifest;

test("package declares zero runtime dependencies", () => {
  assert.deepEqual(Object.keys(pkg.dependencies ?? {}), []);
});

test("package license is AGPL-3.0-or-later", () => {
  assert.equal(pkg.license, "AGPL-3.0-or-later");
});
