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
import relativeTime from '../relativeTime';

const now = Date.parse('2026-11-06T12:00:00Z');

describe('relativeTime', () => {
  it('says how long ago a time was, in the largest unit that fits', () => {
    expect(relativeTime('2026-11-06T10:00:00Z', now, 'en')).toBe('2 hours ago');
    expect(relativeTime('2026-11-05T12:00:00Z', now, 'en')).toBe('yesterday');
    expect(relativeTime('2026-11-06T11:59:30Z', now, 'en')).toBe('now');
  });

  it('says nothing for no time, a time it cannot read, or Go zero time', () => {
    expect(relativeTime(undefined, now)).toBe('');
    expect(relativeTime('not a time', now)).toBe('');
    expect(relativeTime('0001-01-01T00:00:00Z', now)).toBe('');
  });
});
