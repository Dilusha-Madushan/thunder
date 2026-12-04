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
import formatTimestamp from '../formatTimestamp';
import generateGatewayKey from '../generateGatewayKey';

describe('formatTimestamp', () => {
  it('renders a dash when there is no timestamp', () => {
    expect(formatTimestamp(undefined)).toBe('-');
  });

  it('formats a valid timestamp for the locale', () => {
    expect(formatTimestamp('2026-01-02T03:04:05Z')).toBe(new Date('2026-01-02T03:04:05Z').toLocaleString());
  });

  it('keeps a value that is not a date as it is', () => {
    expect(formatTimestamp('not-a-date')).toBe('not-a-date');
  });

  it("renders a dash for Go's zero time, which a declared gateway reports", () => {
    expect(formatTimestamp('0001-01-01T00:00:00Z')).toBe('-');
  });
});

describe('generateGatewayKey', () => {
  it('generates distinct url-safe keys from 32 random bytes', () => {
    const first = generateGatewayKey();
    const second = generateGatewayKey();

    expect(first).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(first).not.toBe(second);
  });
});
