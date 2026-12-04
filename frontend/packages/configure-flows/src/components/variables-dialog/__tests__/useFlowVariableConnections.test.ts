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

import {renderHook} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import useFlowVariableConnections from '../useFlowVariableConnections';

const mockUseConnections = vi.hoisted(() => vi.fn());

vi.mock('@thunderid/configure-connections', () => ({
  ConnectionInstanceCategories: {IDENTITY_PROVIDER: 'identity-provider'},
  useConnections: mockUseConnections,
}));

const google = {id: 'idp-1', name: 'Google login', type: 'google', categories: ['identity-provider']};

describe('useFlowVariableConnections', () => {
  beforeEach(() => {
    mockUseConnections.mockReset().mockReturnValue({data: {connections: [google]}, error: null, refetch: vi.fn()});
  });

  it('lists the identity providers, as the connections the variable components read', () => {
    const {result} = renderHook(() => useFlowVariableConnections());

    expect(result.current.connections).toEqual([google]);
    expect(result.current.error).toBeNull();
    expect(mockUseConnections).toHaveBeenCalledWith({category: 'identity-provider', filter: undefined, limit: 100});
  });

  it('limits the list to what the owning organization unit owns or was shared', () => {
    renderHook(() => useFlowVariableConnections('ou-1'));

    expect(mockUseConnections).toHaveBeenCalledWith({
      category: 'identity-provider',
      filter: 'ouId eq "ou-1"',
      limit: 100,
    });
  });

  it('holds no connections while they load or when they failed, and offers a retry', () => {
    const refetch = vi.fn();
    const failure = new Error('down');

    mockUseConnections.mockReturnValue({data: undefined, error: failure, refetch});
    const {result} = renderHook(() => useFlowVariableConnections());

    expect(result.current.connections).toEqual([]);
    expect(result.current.error).toBe(failure);

    result.current.refetch();

    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
