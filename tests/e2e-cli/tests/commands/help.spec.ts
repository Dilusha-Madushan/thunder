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

/** The usage output. Needs no install and no network. */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { Workspace } from "../../utils/workspace";

test.describe("thunderid --help", () => {
  let workspace: Workspace;
  let session: CliSession;

  test.beforeEach(() => {
    workspace = Workspace.create();
  });

  test.afterEach(async () => {
    await session?.dispose();
    workspace.remove();
  });

  for (const flag of ["--help", "-h"]) {
    test(`${flag} lists the available commands`, async () => {
      session = new CliSession(workspace, [flag]);

      expect(await session.waitForExit()).toBe(0);

      for (const phrase of [
        "Usage: choreo-iam [command] [flags]",
        "upgrade Upgrade to the latest release",
        "try <usecase> Download and launch a use-case sample app",
        "--verbose, -v",
        "--setup",
      ]) {
        expect(session.output, `help output should mention ${JSON.stringify(phrase)}`).toContain(phrase);
      }
    });
  }
});
