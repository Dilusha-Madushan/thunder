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

/** The try command's refusal path. Launching a sample is covered in tests/sample. */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { Workspace } from "../../utils/workspace";

test.describe("thunderid try", () => {
  let workspace: Workspace;
  let session: CliSession;

  test.beforeEach(() => {
    workspace = Workspace.create();
  });

  test.afterEach(async () => {
    await session?.dispose();
    workspace.remove();
  });

  // With no install there is nothing to launch, and the message has to point at the command that
  // creates one rather than failing deeper inside the sample runner.
  test("without an install it directs the user to install first", async () => {
    session = new CliSession(workspace, ["try", "consumer"]);

    await session.expect("No active ThunderID install found. Run `npx choreo-iam` first.");
    expect(await session.waitForExit()).toBe(1);
    expect(workspace.state().active, "a failed try must not record state").toBeUndefined();
  });
});
