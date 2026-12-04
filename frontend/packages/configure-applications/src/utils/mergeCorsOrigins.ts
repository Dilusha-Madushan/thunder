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

import {
  isRowEmpty,
  rowKey,
  toAllowedOrigins,
  toRows,
  validateAllowedOriginRows,
  type AllowedOrigin,
  type AllowedOriginDraftRow,
  type CorsValue,
} from '@thunderid/configure-settings';

/**
 * Builds the CORS PUT payload for adding the Configuration step's origins to the deployment's
 * writable allow-list, without disturbing existing entries. Additions that are blank or already
 * present (writable or read-only) are skipped rather than duplicated or overwritten. Entries are
 * compared by type as well as value, so an added pattern never collides with a literal of the same
 * text.
 *
 * Invalid additions are also skipped, but only as a backstop: the Configuration step blocks Create
 * while any row is invalid, so nothing the admin typed should reach here and disappear.
 */
export default function mergeCorsOrigins(
  writable: AllowedOrigin[],
  readOnly: AllowedOrigin[],
  additions: AllowedOriginDraftRow[],
): CorsValue {
  const existing = new Set([...toRows(writable), ...toRows(readOnly)].map(rowKey));
  const merged: AllowedOrigin[] = [...writable];

  additions.forEach((row) => {
    const key = rowKey(row);
    if (isRowEmpty(row) || existing.has(key)) return;
    if (Object.keys(validateAllowedOriginRows([row]).errors).length > 0) return;
    existing.add(key);
    merged.push(...toAllowedOrigins([row]));
  });

  return {allowedOrigins: merged};
}
