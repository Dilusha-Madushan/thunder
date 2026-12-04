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
import isRegexAnchored from '../isRegexAnchored';

describe('isRegexAnchored', () => {
  // Mirrors the backend's own anchor check, which decides whether it logs a warning for an entry.
  it.each([
    ['^https://x\\.io$', true],
    ['\\Ahttps://x\\.io\\z', true],
    ['^https://x\\.io\\z', true],
    ['^https://x\\.io', false],
    ['https://x\\.io$', false],
    ['https://x\\.io', false],
    ['', false],
  ])('reports %j as %s', (pattern, expected) => {
    expect(isRegexAnchored(pattern)).toBe(expected);
  });

  it('ignores surrounding whitespace', () => {
    expect(isRegexAnchored('  ^https://x\\.io$  ')).toBe(true);
  });

  // An escaped anchor is literal text, so the pattern still searches rather than matching in full.
  it.each([
    ['^https://x\\.io\\$', false],
    ['^https://x\\.io\\\\$', true],
    ['^https://x\\.io\\\\\\$', false],
    ['\\Ahttps://x\\.io\\\\z', false],
    ['^\\$', false],
    ['^\\\\$', true],
  ])('reports %j as %s, reading the backslashes before the anchor', (pattern, expected) => {
    expect(isRegexAnchored(pattern)).toBe(expected);
  });
});
