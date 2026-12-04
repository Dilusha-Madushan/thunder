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

/** --setup re-runs setup against an install that already exists. */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { useShared } from "../../fixtures/shared-install";
import { DEFAULT_PORT, freePort } from "../../utils/ports";
import { Timeouts } from "../../constants/timeouts";

test.describe("thunderid --setup", () => {
  test("re-runs setup without re-downloading", async () => {
    test.setTimeout(Timeouts.INSTALL_TEST);

    const session = new CliSession(useShared(), ["--setup"], { preconfigured: true });

    try {
      await session.expect("Setup requested", Timeouts.STARTUP);
      await session.expect("Setup complete", Timeouts.INSTALL);
      await session.expect("ThunderID started on port", Timeouts.STARTUP);

      expect(await session.waitFor("installed to", 0), "--setup must reuse the install").toBe(false);
    } finally {
      await session.dispose();
      await freePort(DEFAULT_PORT);
    }
  });
});
