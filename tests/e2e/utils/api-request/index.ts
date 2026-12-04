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
 * Authenticated Backend Request Helpers
 *
 * The plumbing every API helper needs: the backend base URL, an admin bearer token, the
 * self-signed-cert allowance, and one consistent error carrying the status and body.
 *
 * Exported as functions rather than a base class: the helpers are peers, not a hierarchy,
 * and the only shared state (the token) is deliberately process-wide.
 */

import type { APIRequestContext, APIResponse } from "@playwright/test";
import { getAdminToken } from "../authentication";

export const serverUrl = process.env.SERVER_URL || "https://localhost:8090";

/** The effective access status a user, agent or application read carries. */
export type ApiAccessStatus = {
  value: "ACTIVE" | "LOCKED" | "SUSPENDED";
  details?: { reason?: string; operatorNote?: string };
};

type Method = "GET" | "POST" | "PUT" | "DELETE";

// One token per worker process, shared by every helper in it. getAdminToken costs two
// /flow/execute round trips plus a token exchange, and the access token outlives a suite run. A
// failed fetch clears the memo so one flaky start does not poison every later test in the worker.
let tokenPromise: Promise<string> | undefined;

function auth(request: APIRequestContext): Promise<string> {
  tokenPromise ??= getAdminToken(request).catch((error: unknown) => {
    tokenPromise = undefined;
    throw error;
  });
  return tokenPromise;
}

/** Authenticated call against the backend. Returns the response as-is, non-2xx included. */
export async function send(
  request: APIRequestContext,
  method: Method,
  path: string,
  data?: unknown
): Promise<APIResponse> {
  const fetchWith = (token: string) =>
    request.fetch(`${serverUrl}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      ignoreHTTPSErrors: true,
      ...(data === undefined ? {} : { data }),
    });

  const usedTokenPromise = auth(request);
  const response = await fetchWith(await usedTokenPromise);
  if (response.status() !== 401) {
    return response;
  }
  // The memoized token may have expired mid-suite; get a fresh one and retry once.
  if (tokenPromise === usedTokenPromise) {
    tokenPromise = undefined;
  }
  return fetchWith(await auth(request));
}

/** Same as `send`, but a non-2xx becomes an error carrying the status and response body. */
export async function sendOk(
  request: APIRequestContext,
  method: Method,
  path: string,
  data?: unknown
): Promise<APIResponse> {
  const response = await send(request, method, path, data);
  if (!response.ok()) {
    throw new Error(`${method} ${path} failed (${response.status()}): ${await response.text()}`);
  }
  return response;
}

/**
 * Writes a server configuration section through an import with the Data Plane's management API
 * key (MANAGEMENT_API_KEY), the only way a Data Plane takes one. Fails unless the section imports.
 */
export async function importServerConfigOk(request: APIRequestContext, name: string, value: unknown): Promise<void> {
  const apiKey = process.env.MANAGEMENT_API_KEY;
  if (!apiKey) {
    throw new Error("MANAGEMENT_API_KEY environment variable is required to write server configuration");
  }
  const response = await request.post(`${serverUrl}/import`, {
    headers: { "API-Key": apiKey },
    ignoreHTTPSErrors: true,
    data: {
      content: JSON.stringify({ resource_type: "server_config", name, value }),
      options: { upsert: true },
    },
  });
  const body = await response.text();
  if (!response.ok() || JSON.parse(body).summary?.failed !== 0) {
    throw new Error(`Importing server config ${name} failed (${response.status()}): ${body}`);
  }
}
