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

/** Reclaiming the port has to actually stop the holder before the server binds. */

import { test, expect } from "@playwright/test";
import { CliSession, Keys } from "../../utils/cli-session";
import { useShared } from "../../fixtures/shared-install";
import { DEFAULT_PORT, PortHolder, freePort, waitForReady } from "../../utils/ports";
import { Timeouts } from "../../constants/timeouts";

test.describe("reclaiming a contested port", () => {
  test("stops the holder and binds the port", async () => {
    const holder = await PortHolder.start(DEFAULT_PORT);
    const session = new CliSession(useShared(), [], { preconfigured: true });

    try {
      await session.expect("is already in use", Timeouts.STARTUP);
      await session.expect("and continue");

      // The kill option is preselected.
      await session.send(Keys.ENTER);

      await session.expect("ThunderID started on port", Timeouts.STARTUP);
      expect(session.startedPort()).toBe(DEFAULT_PORT);
      expect(holder.alive, "the holder should have been stopped").toBe(false);
      expect(await waitForReady(DEFAULT_PORT), `no readiness on the reclaimed port\n\n${session.tail(40)}`).toBe(true);
    } finally {
      await session.dispose();
      await freePort(DEFAULT_PORT);
      await holder.stop();
    }
  });
});
