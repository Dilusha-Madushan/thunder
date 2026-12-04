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

import {describe, it, expect} from 'vitest';
import {CONTEXT_TOKENS, CONTEXT_TOKEN_KEYS} from '../template-tokens';

describe('CONTEXT_TOKEN_KEYS', () => {
  // The editor preview validates {{ctx(key)}} against this set, so it must stay derived from the catalog
  // the picker offers — never a hand-maintained second list that could drift.
  it('is the ctx key of every CONTEXT_TOKENS entry', () => {
    const expected = CONTEXT_TOKENS.map((token) => /^\{\{ctx\(([A-Za-z0-9_.-]+)\)\}\}$/.exec(token.insert)?.[1]);
    expect(expected.every((key) => key !== undefined)).toBe(true);
    expect(CONTEXT_TOKEN_KEYS).toEqual(new Set(expected));
  });

  // The account-lock email templates fill these keys, so the editor must not flag them as unknown.
  it('offers the account-lock email keys', () => {
    expect(CONTEXT_TOKEN_KEYS.has('lockedAuthenticationMethod')).toBe(true);
    expect(CONTEXT_TOKEN_KEYS.has('lockDuration')).toBe(true);
    expect(CONTEXT_TOKEN_KEYS.has('unlockTime')).toBe(true);
  });

  it('gives every lock email token a context label key', () => {
    const lockTokens = CONTEXT_TOKENS.filter((token) =>
      ['{{ctx(lockedAuthenticationMethod)}}', '{{ctx(lockDuration)}}', '{{ctx(unlockTime)}}'].includes(token.insert),
    );
    expect(lockTokens.map((token) => token.labelKey)).toEqual([
      'editor.tokens.labels.context.lockedAuthenticationMethod',
      'editor.tokens.labels.context.lockDuration',
      'editor.tokens.labels.context.unlockTime',
    ]);
  });
});
