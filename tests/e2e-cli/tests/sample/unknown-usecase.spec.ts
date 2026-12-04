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

/** `try` validates the sample name against knownSamples once an install exists. */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { useShared } from "../../fixtures/shared-install";
import { Timeouts } from "../../constants/timeouts";

test.describe("thunderid try, unknown usecase", () => {
  // "consumer" is the REPL slash command (/try-consumer), not a sample name, so it is the
  // mistake a user is most likely to make on the command line. The error has to name what is
  // actually available rather than just refusing.
  test("names the available samples", async () => {
    const session = new CliSession(useShared(), ["try", "consumer"], { preconfigured: true });

    try {
      await session.expect(`unknown sample "consumer"`, Timeouts.SHORT);
      await session.expect("available: wayfinder");
      expect(await session.waitForExit()).toBe(1);
    } finally {
      await session.dispose();
    }
  });
});
