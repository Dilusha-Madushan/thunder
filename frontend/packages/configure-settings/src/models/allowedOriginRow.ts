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
 * The two shapes an allowed origin can take on the wire: a literal origin string or a `{regex}`
 * entry. The admin picks this per row; it is never inferred from the text.
 *
 * @public
 */
export const AllowedOriginTypes = {
  ORIGIN: 'origin',
  REGEX: 'regex',
} as const;

/**
 * The type of a single allowed-origin row.
 *
 * @public
 */
export type AllowedOriginType = (typeof AllowedOriginTypes)[keyof typeof AllowedOriginTypes];

/**
 * One editable allowed-origin row.
 *
 * @public
 */
export interface AllowedOriginDraftRow {
  /** Stable client-only key for React and per-row error lookup. Never sent to the server. */
  id: string;
  /** Whether this row is a literal origin or a regex pattern. */
  type: AllowedOriginType;
  /** The origin or pattern text, without the decorative `/` delimiters shown for regex rows. */
  value: string;
}
