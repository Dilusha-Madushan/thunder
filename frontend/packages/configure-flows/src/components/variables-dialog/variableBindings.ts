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

import {VARIABLE_PLACEHOLDER_PATTERN} from './variableIdentifier';

/**
 * The properties of a step with the bindings to one variable pointed at another, or taken off when `to` is `null`.
 * Returns `undefined` when no property is bound to the variable, so the step is left as it is.
 *
 * @param properties - The properties of a step
 * @param from - The identifier the bindings name now
 * @param to - The identifier they should name, or `null` to unbind them
 * @returns The new properties, or `undefined` when none was bound to the variable
 */
export const rewriteBindings = (
  properties: Record<string, unknown> | undefined,
  from: string,
  to: string | null,
): Record<string, unknown> | undefined => {
  const next: Record<string, unknown> = {};
  let changed = false;

  Object.entries(properties ?? {}).forEach(([key, value]) => {
    const bound: string | undefined =
      typeof value === 'string' ? VARIABLE_PLACEHOLDER_PATTERN.exec(value.trim())?.[1] : undefined;

    if (bound !== from) {
      next[key] = value;
      return;
    }

    changed = true;
    if (to !== null) next[key] = `{{var(${to})}}`;
  });

  return changed ? next : undefined;
};
