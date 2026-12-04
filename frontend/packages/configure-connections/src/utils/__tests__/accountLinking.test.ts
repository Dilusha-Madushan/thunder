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

import {describe, expect, it} from 'vitest';
import {fromAccountLinking, type KeyedLink, newLinkRow, toAccountLinking} from '../accountLinking';

describe('toAccountLinking', () => {
  it('returns undefined when every row is empty', () => {
    const rows: KeyedLink[] = [
      {key: 1, value: ''},
      {key: 2, value: '  '},
    ];
    expect(toAccountLinking(rows)).toBeUndefined();
  });

  it('trims values and drops empty rows', () => {
    const rows: KeyedLink[] = [
      {key: 1, value: ' email '},
      {key: 2, value: ''},
      {key: 3, value: 'username'},
    ];
    expect(toAccountLinking(rows)).toEqual({attributes: ['email', 'username']});
  });
});

describe('fromAccountLinking', () => {
  it('returns a single empty starter row for undefined config', () => {
    const rows = fromAccountLinking(undefined);
    expect(rows).toHaveLength(1);
    expect(rows[0].value).toBe('');
  });

  it('keys every existing attribute, preserving order', () => {
    const rows = fromAccountLinking({attributes: ['email', 'username']});
    expect(rows.map((row) => row.value)).toEqual(['email', 'username']);
    expect(new Set(rows.map((row) => row.key)).size).toBe(rows.length);
  });
});

describe('newLinkRow', () => {
  it('returns a fresh empty row with a unique key', () => {
    const a = newLinkRow();
    const b = newLinkRow();
    expect(a.value).toBe('');
    expect(a.key).not.toBe(b.key);
  });
});
