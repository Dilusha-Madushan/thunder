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
import type {CspScopeRow} from '../../models/cspDirectiveRow';
import validateCspDirectiveRows, {isInvalidCspSource} from '../validateCspDirectiveRows';

const row = (override: string[] | undefined, base: string[] = []): CspScopeRow => ({
  directive: 'script-src',
  base,
  override,
  draftId: override ? 'a' : undefined,
});

describe('validateCspDirectiveRows', () => {
  it('ignores rows without an override', () => {
    expect(validateCspDirectiveRows([row(undefined, ["'self'"])])).toEqual({});
  });

  it('accepts a valid override, and an empty directive with no default value', () => {
    expect(validateCspDirectiveRows([row(["'self'", 'data:'], ["'self'"]), row([])])).toEqual({});
  });

  it.each([";'self'", "'self',", 'a b'])('rejects the source %s', (source) => {
    expect(isInvalidCspSource(source)).toBe(true);
    expect(validateCspDirectiveRows([row([source])])).toEqual({a: 'invalidSource'});
  });

  it('rejects removing every source from a directive with a default value', () => {
    expect(validateCspDirectiveRows([row([], ["'self'"])])).toEqual({a: 'noSources'});
  });

  it('rejects emptying a saved directive that has no default value', () => {
    expect(validateCspDirectiveRows([{...row([]), saved: true}])).toEqual({a: 'noSourcesNoDefault'});
  });

  it("rejects 'none' combined with other sources", () => {
    expect(validateCspDirectiveRows([row(["'none'", "'self'"])])).toEqual({a: 'noneWithOthers'});
  });
});
