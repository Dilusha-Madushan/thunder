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

/** Directory that holds both the registry and the SDK & tool docs. */
const REGISTRY_SEGMENT = 'sdks-and-tools';

/**
 * The registry entry a docs URL belongs to, if any.
 *
 * Pages under `sdks-and-tools/<id>/` are leaves of that entry's detail page
 * rather than nodes in a docs tree, so they trade the sidebar for a link back
 * to it. Returns undefined for the entry's own overview, which is a docs page
 * in its own right, and for anything outside the registry.
 */
export default function sdkIdFromPath(pathname: string): string | undefined {
  const match = new RegExp(`/${REGISTRY_SEGMENT}/([^/]+)/(.+)$`).exec(pathname);
  if (!match) return undefined;
  const [, id, rest] = match;
  return rest.replace(/\/$/, '') === 'overview' ? undefined : id;
}
