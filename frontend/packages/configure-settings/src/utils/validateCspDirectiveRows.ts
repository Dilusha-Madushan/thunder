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

import {CSP_NONE_SOURCE} from './cspDirectiveRows';
import type {CspScopeRow} from '../models/cspDirectiveRow';

/**
 * A blocking problem with a directive the admin set.
 *
 * @public
 */
export type CspDirectiveRowError = 'invalidSource' | 'noSources' | 'noSourcesNoDefault' | 'noneWithOthers';

/**
 * The English copy for each issue code, used as the fallback when resolving
 * `settings:csp.validation.<code>`.
 *
 * @public
 */
export const CspDirectiveRowIssueFallbacks: Record<CspDirectiveRowError, string> = {
  invalidSource: "A source can't contain a semicolon or comma.",
  noSources: 'Add at least one source, or reset the directive to its default.',
  noSourcesNoDefault: 'Add at least one source, or remove the directive.',
  noneWithOthers: "'none' can't be combined with other sources.",
};

/**
 * Reports whether the backend would reject a source.
 *
 * @param source - A single source
 * @returns Whether the source holds a separator character
 *
 * @public
 */
export function isInvalidCspSource(source: string): boolean {
  return /[\s;,]/.test(source);
}

/**
 * Validates the directives the admin set.
 *
 * @param rows - Rows of one or more scopes
 * @returns The errors, keyed by draft row id
 *
 * @public
 */
export default function validateCspDirectiveRows(rows: CspScopeRow[]): Record<string, CspDirectiveRowError> {
  const errors: Record<string, CspDirectiveRowError> = {};

  rows.forEach((row) => {
    if (row.draftId === undefined || row.override === undefined) {
      return;
    }
    const sources = row.override;
    if (sources.some(isInvalidCspSource)) {
      errors[row.draftId] = 'invalidSource';
    } else if (sources.length === 0 && row.base.length > 0) {
      errors[row.draftId] = 'noSources';
    } else if (sources.length === 0 && row.saved) {
      errors[row.draftId] = 'noSourcesNoDefault';
    } else if (sources.includes(CSP_NONE_SOURCE) && sources.length > 1) {
      errors[row.draftId] = 'noneWithOthers';
    }
  });

  return errors;
}
