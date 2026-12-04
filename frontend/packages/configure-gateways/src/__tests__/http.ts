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

export const SERVER_URL = 'https://localhost:8090';

export interface HttpCall {
  url: string;
  method: string;
  data?: unknown;
}

type Handler = (call: HttpCall) => unknown;

/**
 * Builds an `http.request` stand-in that answers by `METHOD path`, so a test states the API it
 * expects rather than the order calls arrive in. A handler that throws rejects the request.
 */
export function createHttpRouter(routes: Record<string, unknown>): (call: HttpCall) => Promise<unknown> {
  return async (call: HttpCall): Promise<unknown> => {
    const path = call.url.replace(SERVER_URL, '');
    const route = routes[`${call.method} ${path}`] ?? routes[`${call.method} ${path.split('?')[0]}`];
    if (route === undefined) {
      throw new Error(`Unexpected request: ${call.method} ${path}`);
    }
    const data = typeof route === 'function' ? (route as Handler)(call) : route;
    return Promise.resolve({data});
  };
}

/**
 * An error shaped like the one the HTTP client rejects with for an API error envelope.
 */
export function apiError(status: number, code?: string): Error {
  return Object.assign(new Error('raw server text'), {
    response: {status, data: code ? {code, message: {key: 'x', defaultValue: 'raw server text'}} : undefined},
  });
}

/** A version's hash for tests: its shown part is the number padded to seven characters. */
export function versionHash(n: number): string {
  return String(n).padStart(7, '0') + 'a'.repeat(57);
}
