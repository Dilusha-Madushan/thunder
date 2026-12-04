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

import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import formatRelativeTime from '../formatRelativeTime';

const NOW = new Date('2026-11-04T12:00:00Z');

describe('formatRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('describes a past moment in its largest whole unit', () => {
    expect(formatRelativeTime(new Date('2026-11-04T09:00:00Z'), 'en')).toBe('3 hours ago');
  });

  it('describes a future moment', () => {
    expect(formatRelativeTime(new Date('2026-11-06T12:00:00Z'), 'en')).toBe('in 2 days');
  });

  it('uses words for adjacent units', () => {
    expect(formatRelativeTime(new Date('2026-11-03T12:00:00Z'), 'en')).toBe('yesterday');
  });

  it('falls back to seconds under a minute', () => {
    expect(formatRelativeTime(NOW, 'en')).toBe('now');
  });

  it('formats in the given locale', () => {
    expect(formatRelativeTime(new Date('2026-11-04T09:00:00Z'), 'fr')).toBe('il y a 3 heures');
  });
});
