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
 * Generates a handle from a display name.
 *
 * Lowercases and trims the input, replaces every run of characters outside `[a-z0-9]` with the
 * separator, and removes leading and trailing separators.
 *
 * @example
 * generateHandle('Customer Accounts')      // => 'customer-accounts'
 * generateHandle('  My@Api#V2 ')           // => 'my-api-v2'
 * generateHandle('Payments API', '_')      // => 'payments_api'
 *
 * @param name - The display name to derive the handle from.
 * @param separator - The character that joins the words. Defaults to `-`.
 * @returns The generated handle.
 */
export default function generateHandle(name: string, separator = '-'): string {
  return name
    .toLowerCase()
    .trim()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join(separator);
}
