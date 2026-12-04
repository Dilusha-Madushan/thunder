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
 * The redirect URIs a new application is created with. Entered ones replace the template's, keeping a
 * callback URL entered on the details step; with none entered, the callback URL or the template's are used.
 */
export default function resolveRedirectUris(
  templateUris: string[],
  callbackUrl: string,
  enteredUris: string[],
): string[] {
  const entered = enteredUris.map((uri) => uri.trim()).filter(Boolean);
  if (entered.length === 0) {
    return callbackUrl ? [callbackUrl] : templateUris;
  }
  return Array.from(new Set([...(callbackUrl ? [callbackUrl] : []), ...entered]));
}
