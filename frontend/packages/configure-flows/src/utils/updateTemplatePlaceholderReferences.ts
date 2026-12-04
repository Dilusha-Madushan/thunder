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

import generateResourceId from './generateResourceId';
import type {JsonArray, JsonObject, JsonValue} from '../models/json';

interface Replacer {
  key?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  /**
   * Prefix for generated ids. Node ids surface as the step title on the
   * canvas, so a purposeful prefix (e.g. `recovery_call`) keeps otherwise
   * identical nodes tellable apart.
   */
  prefix?: string;
  [key: string]: unknown;
}

/**
 * Matches a `{{KEY}}` placeholder, whether it is the whole string or embedded in a longer one,
 * e.g. the `data-action-ref` sentinel inside a rich text's HTML label. Deliberately restricted to
 * identifier characters so the runtime template literals (`{{ t(...) }}`,
 * `{{meta(application.url)}}`) never match.
 */
const PLACEHOLDER = /\{\{([A-Za-z0-9_]+)\}\}/g;

const updateTemplatePlaceholderReferences = <T = JsonValue>(
  obj: T,
  replacers: Replacer[],
): [T, Map<string, string>] => {
  const placeholderCache = new Map<string, string>();

  // Resolves one placeholder key to its replacement, minting generated ids at most once so
  // every occurrence of a key (the `action.ref` and the label's `data-action-ref`, say) ends
  // up with the same value. Returns undefined when the key has no replacement to apply, which
  // leaves the placeholder as authored.
  const resolvePlaceholder = (placeholderKey: string): string | undefined => {
    if (placeholderCache.has(placeholderKey)) {
      return placeholderCache.get(placeholderKey);
    }

    const replacer = replacers?.find((r) => r.key === placeholderKey || r.placeholder === placeholderKey);

    if (!replacer) {
      return undefined;
    }

    let replacementValue: string;

    if (replacer.type === 'ID') {
      replacementValue = generateResourceId(replacer.prefix ?? replacer.type);
    } else if (replacer.value !== undefined) {
      replacementValue = replacer.value;
    } else {
      return undefined;
    }

    placeholderCache.set(placeholderKey, replacementValue);

    return replacementValue;
  };

  const replacePlaceholders = (input: JsonValue): JsonValue => {
    if (typeof input === 'string') {
      // Only a written-out `{{KEY}}` is substituted, so a literal that happens to read like a
      // replacer key, such as the key of a replacer definition itself, is left alone.
      return input.replace(PLACEHOLDER, (match, placeholderKey: string) => resolvePlaceholder(placeholderKey) ?? match);
    }
    if (Array.isArray(input)) {
      return input.map((value) => replacePlaceholders(value)) as JsonArray;
    }
    if (typeof input === 'object' && input !== null) {
      return Object.fromEntries(
        Object.entries(input).map(([key, value]) => [key, replacePlaceholders(value)]),
      ) as JsonObject;
    }

    return input;
  };

  return [replacePlaceholders(obj as unknown as JsonValue) as unknown as T, placeholderCache];
};

export default updateTemplatePlaceholderReferences;
