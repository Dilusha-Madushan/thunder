// Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
//
// Choreo Labs licenses this file to you under the Apache License,
// Version 2.0 (the "License"); you may not use this file except
// in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing,
// software distributed under the License is distributed on an
// "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, either express or implied. See the License for the
// specific language governing permissions and limitations
// under the License.

/**
 * Restores the executable bit on node-pty's spawn-helper.
 *
 * node-pty ships prebuilt binaries, and the extraction into the pnpm store drops the mode bits on
 * `spawn-helper`. The native addon then loads fine but every pty.spawn() fails with the opaque
 * "posix_spawnp failed", because the helper it execs is not executable. Without this the whole
 * suite fails on a fresh install.
 *
 * Not needed on Windows, which uses conpty rather than a helper binary.
 */

const fs = require("fs");
const path = require("path");

if (process.platform === "win32") process.exit(0);

let packageDir;
try {
  packageDir = path.dirname(require.resolve("node-pty/package.json"));
} catch {
  // node-pty is absent (a lint- or type-check-only install), so there is nothing to fix.
  process.exit(0);
}

const candidates = [
  path.join(packageDir, "prebuilds", `${process.platform}-${process.arch}`, "spawn-helper"),
  path.join(packageDir, "build", "Release", "spawn-helper"),
];

for (const helper of candidates) {
  if (!fs.existsSync(helper)) continue;
  const mode = fs.statSync(helper).mode;
  if (mode & 0o111) continue;
  fs.chmodSync(helper, 0o755);
  console.log(`node-pty: restored the executable bit on ${path.relative(process.cwd(), helper)}`);
}
