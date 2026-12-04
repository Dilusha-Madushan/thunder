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

/** /stop takes the server down and ends the session. */

import { test, expect } from "../../fixtures/cli";
import { isPortInUse } from "../../utils/ports";
import { Timeouts } from "../../constants/timeouts";

test.describe("REPL /stop", () => {
  test("shuts the server down and exits", async ({ repl }) => {
    await repl.session.runSlash("/stop");
    await repl.session.expect("ThunderID stopped.", Timeouts.STARTUP);

    expect(await isPortInUse(repl.port), `port ${repl.port} should be released by /stop`).toBe(false);
    expect(await repl.session.exitRepl()).toBe(0);
  });
});
