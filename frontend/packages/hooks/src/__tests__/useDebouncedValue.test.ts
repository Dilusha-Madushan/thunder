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

import {act, renderHook} from '@thunderid/test-utils';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import useDebouncedValue from '../useDebouncedValue';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts with the value it is given', () => {
    const {result} = renderHook(() => useDebouncedValue('a', 300));

    expect(result.current).toBe('a');
  });

  it('takes a new value only once it has stayed the same for the delay', () => {
    const {result, rerender} = renderHook(({value}: {value: string}) => useDebouncedValue(value, 300), {
      initialProps: {value: 'a'},
    });

    rerender({value: 'ab'});
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({value: 'abc'});
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('abc');
  });

  it('keeps a function value as it is, neither calling it at first nor once it settles', () => {
    const first = vi.fn(() => 'called');
    const second = vi.fn(() => 'called');
    const {result, rerender} = renderHook(({value}: {value: () => string}) => useDebouncedValue(value, 300), {
      initialProps: {value: first},
    });
    expect(result.current).toBe(first);

    rerender({value: second});
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current).toBe(second);
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
  });
});
