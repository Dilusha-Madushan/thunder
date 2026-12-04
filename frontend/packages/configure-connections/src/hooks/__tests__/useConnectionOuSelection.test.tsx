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
import {beforeEach, describe, expect, it, vi} from 'vitest';
import useConnectionOuSelection from '../useConnectionOuSelection';

const ouState = {hasMultipleOUs: false, isLoading: false, isError: false, ouList: [{id: 'ou-default'}]};

vi.mock('@thunderid/configure-organization-units', () => ({
  useHasMultipleOUs: () => ouState,
}));

describe('useConnectionOuSelection', () => {
  beforeEach(() => {
    ouState.hasMultipleOUs = false;
    ouState.isLoading = false;
    ouState.isError = false;
    ouState.ouList = [{id: 'ou-default'}];
  });

  it('implies the only organization unit without asking', () => {
    const {result} = renderHook(() => useConnectionOuSelection());

    expect(result.current.ouId).toBe('ou-default');
    expect(result.current.needsPicker).toBe(false);
  });

  it('leaves the id empty and asks for a pick when there are several organization units', () => {
    ouState.hasMultipleOUs = true;
    ouState.ouList = [{id: 'ou-a'}, {id: 'ou-b'}];
    const {result} = renderHook(() => useConnectionOuSelection());

    expect(result.current.ouId).toBe('');
    expect(result.current.needsPicker).toBe(true);

    act(() => result.current.setOuId('ou-b'));

    expect(result.current.ouId).toBe('ou-b');
  });

  it('leaves the id empty when there is no organization unit', () => {
    ouState.ouList = [];
    const {result} = renderHook(() => useConnectionOuSelection());

    expect(result.current.ouId).toBe('');
  });

  it('does not imply the only organization unit when a lookup failed', () => {
    ouState.isError = true;
    const {result} = renderHook(() => useConnectionOuSelection());

    expect(result.current.ouId).toBe('');
  });
});
