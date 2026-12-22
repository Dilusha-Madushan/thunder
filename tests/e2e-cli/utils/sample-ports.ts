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
 * The fixed ports the Wayfinder sample binds, from sampleServicePorts in
 * internal/commands/sample/sample.go. None are configurable, and the bundle's OAuth redirect
 * URIs hardcode the frontend origin, so the sample cannot be moved off them.
 */

import { DEFAULT_PORT, freePort } from "./ports";

export const SAMPLE_PORTS = {
  /** Vite frontend. */
  FRONTEND: 5173,
  /** Backend API. */
  BACKEND: 8787,
  /** SMTP inbox UI. */
  INBOX: 8788,
  /** SMTP server. */
  SMTP: 2525,
  /** Lounge kiosk. */
  LOUNGE: 8795,
  /** AI concierge agent, only started by the agent try-out. */
  AI_AGENT: 8790,
} as const;

/**
 * Releases everything a sample run leaves behind.
 *
 * `try` installs no signal handler and never calls StopServices, so the CLI exits with npm and
 * all five services still running, plus the ThunderID server it restarted. Cleaning up is
 * entirely the caller's job.
 */
export async function stopSample(): Promise<void> {
  await stopSampleServices();
  await freePort(DEFAULT_PORT);
}

/**
 * Releases the sample's own ports and leaves the ThunderID server alone, for a spec whose REPL
 * session owns that server and frees it on teardown.
 */
export async function stopSampleServices(): Promise<void> {
  for (const port of Object.values(SAMPLE_PORTS)) {
    await freePort(port);
  }
}
