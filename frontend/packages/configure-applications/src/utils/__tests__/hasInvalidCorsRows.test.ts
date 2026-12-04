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

import {AllowedOriginTypes, createRow} from '@thunderid/configure-settings';
import {describe, expect, it} from 'vitest';
import hasInvalidCorsRows from '../hasInvalidCorsRows';

const origin = (value: string) => createRow(AllowedOriginTypes.ORIGIN, value);
const regex = (value: string) => createRow(AllowedOriginTypes.REGEX, value);

describe('hasInvalidCorsRows', () => {
  it('is false for an empty list', () => {
    expect(hasInvalidCorsRows([])).toBe(false);
  });

  it('is false for the untouched placeholder row', () => {
    expect(hasInvalidCorsRows([origin('')])).toBe(false);
  });

  it('is false for valid origin and regex rows', () => {
    expect(hasInvalidCorsRows([origin('https://app.example.com'), regex('^https://x\\.io$')])).toBe(false);
  });

  it('is true for an origin row carrying a path', () => {
    expect(hasInvalidCorsRows([origin('https://example.com/path')])).toBe(true);
  });

  it('is true for a regex row that does not compile', () => {
    expect(hasInvalidCorsRows([regex('(bad')])).toBe(true);
  });

  it('is false for an unanchored regex, which only warns', () => {
    expect(hasInvalidCorsRows([regex('acme\\.io')])).toBe(false);
  });
});
