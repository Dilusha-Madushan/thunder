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

/** /status reports whether the server this session started is answering. */

import { test, expect } from "../../fixtures/cli";

test.describe("REPL /status", () => {
  test("reports the running server and its console URL", async ({ repl }) => {
    await repl.session.runSlash("/status");

    await repl.session.expect("ThunderID is running at");
    await repl.session.expect("Console:");
    // The URL has to carry the port this session actually bound, since that is what a user would
    // click, and a stale port would send them to nothing.
    expect(repl.session.output).toContain(`:${repl.port}/console`);
  });
});
