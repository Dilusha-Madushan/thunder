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
 * Returns the host an address names, or the address itself when it names none.
 *
 * @param url - The address to read the host from.
 * @returns The host, with its port when it has one, or `url` when it is not a valid absolute URL.
 */
export default function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
