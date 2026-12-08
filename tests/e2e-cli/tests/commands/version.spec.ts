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

/** The version output. Needs no install and no network. */

import { test, expect } from "@playwright/test";
import { CliSession } from "../../utils/cli-session";
import { Workspace } from "../../utils/workspace";

test.describe("thunderid --version", () => {
  let workspace: Workspace;
  let session: CliSession;

  test.beforeEach(() => {
    workspace = Workspace.create();
  });

  test.afterEach(async () => {
    await session?.dispose();
    workspace.remove();
  });

  for (const flag of ["--version", "-V"]) {
    test(`${flag} prints the CLI version and exits`, async () => {
      session = new CliSession(workspace, [flag]);

      expect(await session.waitForExit()).toBe(0);
      expect(session.output.trim()).toMatch(/^choreo-iam \S+$/);
    });
  }

  test("takes precedence over a command", async () => {
    session = new CliSession(workspace, ["upgrade", "--version"]);

    expect(await session.waitForExit()).toBe(0);
    expect(session.output.trim()).toMatch(/^choreo-iam \S+$/);
  });

  test("is documented in the usage output", async () => {
    session = new CliSession(workspace, ["--help"]);

    expect(await session.waitForExit()).toBe(0);
    expect(session.output).toContain("--version, -V");
  });
});
