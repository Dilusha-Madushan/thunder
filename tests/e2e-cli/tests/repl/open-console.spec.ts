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
 * /open-console hands the console URL to the system browser.
 *
 * utils.OpenBrowser shells out to `open` or `xdg-open` with no suppression hook, so the session
 * runs with a recording stub earlier on PATH. Nothing opens, and the URL the CLI chose becomes
 * assertable, which is the part of the command worth testing.
 */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { BrowserStub } from "../../utils/browser-stub";
import { useShared } from "../../fixtures/shared-install";
import { releasePortIfBound, waitForReady } from "../../utils/ports";
import { Timeouts } from "../../constants/timeouts";

test.describe("REPL /open-console", () => {
  test("opens the console URL for the port in use", async () => {
    const stub = BrowserStub.create();
    const session = new CliSession(useShared(), [], { preconfigured: true, pathPrefix: stub.binDir });
    let port = 0;

    try {
      await session.expect("ThunderID started on port", Timeouts.STARTUP);
      port = session.startedPort();
      if (!(await waitForReady(port, Timeouts.SHORT))) {
        throw new Error(`Server did not become ready on port ${port}`);
      }

      await session.runSlash("/open-console");
      await session.expect("Opening");

      // OpenBrowser uses cmd.Start() rather than Run, so the CLI does not wait for the opener
      // and neither can the assertion.
      await expect
        .poll(() => stub.openedUrls(), { timeout: Timeouts.SHORT })
        .toEqual([expect.stringContaining(`:${port}/console`)]);
    } finally {
      await session.dispose();
      await releasePortIfBound(port);
      stub.remove();
    }
  });
});
