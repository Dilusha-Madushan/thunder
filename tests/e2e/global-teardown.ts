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
 * Global Teardown
 *
 * Runs once after all tests complete.
 */

import fs from "fs";
import path from "path";

async function globalTeardown() {
  // The backend restarts fresh for every run, so a per-worker auth file can still look unexpired
  // by the wall clock (see checkTokensExpired() in console-admin-auth-utils.ts) while holding a
  // token the next run's server instance has never heard of. Clearing them here forces every
  // worker to log in again next run instead of failing mid-test on a stale token.
  const authDir = path.join(__dirname, "playwright/.auth");
  if (!fs.existsSync(authDir)) {
    return;
  }

  fs.readdirSync(authDir)
    .filter(file => file.startsWith("console-admin-") && file.endsWith(".json"))
    .forEach(file => fs.unlinkSync(path.join(authDir, file)));
}

export default globalTeardown;
