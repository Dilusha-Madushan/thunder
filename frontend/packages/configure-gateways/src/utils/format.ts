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

/** The first seven characters of a version's hash, which is how a version is named. */
export const shortHash = (hash: string | undefined): string => (hash ?? '').slice(0, 7);

/** A version's label: "v14" by its number, or its short hash when it has none. */
export function versionLabel(hash: string | undefined, ordinal?: number): string {
  if (ordinal !== undefined) return `v${ordinal}`;
  return shortHash(hash);
}
