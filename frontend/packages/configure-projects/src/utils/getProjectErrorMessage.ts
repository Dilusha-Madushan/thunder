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

import type {ApiError} from '@thunderid/types';

type TranslateFn = (key: string, options?: Record<string, unknown>) => string;

/**
 * The reason a project request failed, for showing to the user.
 *
 * The project API answers with its own `PRJ-` codes, so a code-only lookup finds no message for most
 * of them. The reason is resolved in this order:
 *
 * 1. A console message for the code (`common:errors.<code>`), so a reason can be reworded locally.
 * 2. The description the API sent, translated by its key and falling back to its default text.
 * 3. The given fallback message.
 */
export default function getProjectErrorMessage(
  error: Error,
  t: TranslateFn,
  fallbackKey: string,
  fallbackDefaultValue: string,
): string {
  const apiError = (error as {response?: {data?: Partial<ApiError>}}).response?.data;

  if (apiError?.code) {
    const local = t(`common:errors.${apiError.code}`, {defaultValue: ''});
    if (local) {
      return local;
    }
  }

  const {description} = apiError ?? {};
  if (typeof description === 'string' && description.trim()) {
    return description;
  }
  if (typeof description === 'object' && description?.defaultValue) {
    return t(description.key, {...description.params, defaultValue: description.defaultValue});
  }

  return t(fallbackKey, {defaultValue: fallbackDefaultValue});
}
