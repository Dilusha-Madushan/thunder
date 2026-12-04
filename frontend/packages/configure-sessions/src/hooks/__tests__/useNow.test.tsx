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

import {act, render, screen} from '@thunderid/test-utils';
import type {JSX} from 'react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import useNow from '../useNow';

function Clock(): JSX.Element {
  return <span>{useNow(1000)}</span>;
}

describe('useNow', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shares one timer between every component asking for the same interval, and stops it after the last', () => {
    const setIntervalSpy = vi.spyOn(globalThis, 'setInterval');
    const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');

    const {unmount} = render(
      <>
        <Clock />
        <Clock />
        <Clock />
      </>,
    );

    expect(setIntervalSpy.mock.calls.filter(([, delay]) => delay === 1000)).toHaveLength(1);

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalledTimes(1);
  });

  it('re-renders with the new time on every tick', () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
      render(<Clock />);
      const before = Number(screen.getByText(/^\d+$/).textContent);

      act(() => {
        vi.advanceTimersByTime(1000);
      });

      expect(Number(screen.getByText(/^\d+$/).textContent)).toBe(before + 1000);
    } finally {
      vi.useRealTimers();
    }
  });
});
