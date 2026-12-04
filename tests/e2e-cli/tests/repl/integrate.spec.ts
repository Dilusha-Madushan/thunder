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
 * /integrate-<platform> fetches that platform's guide from the docs site and renders it in the
 * REPL. This reaches thunderid.dev, the same host the release manifest comes from.
 */

import { test, expect } from "../../fixtures/cli";
import { Timeouts } from "../../constants/timeouts";

test.describe("REPL /integrate", () => {
  test("loads the React guide", async ({ repl }) => {
    await repl.session.runSlash("/integrate-react");

    await repl.session.expect("React", Timeouts.REMOTE);
    // The command reports a fetch failure inline rather than erroring out, so a broken docs URL
    // would otherwise render as a passing test.
    expect(repl.session.output, "the guide should have loaded").not.toContain("Could not load");
  });
});
