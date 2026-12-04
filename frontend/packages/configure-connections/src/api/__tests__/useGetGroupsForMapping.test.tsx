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

import {renderHook, waitFor} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import useGetGroupsForMapping from '../useGetGroupsForMapping';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: () => 'http://localhost:8090'}),
  };
});

describe('useGetGroupsForMapping', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset().mockResolvedValue({data: {groups: [{id: 'group-1', name: 'Admins'}]}});
  });

  it("lists groups from the connection's organization unit", async () => {
    const {result} = renderHook(() => useGetGroupsForMapping({limit: 100, ouId: 'ou-1'}));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const url = new URL((mockHttpRequest.mock.calls[0][0] as {url: string}).url);
    expect(url.pathname).toBe('/groups');
    expect(url.searchParams.get('filter')).toBe('ouId eq "ou-1"');
    expect(url.searchParams.get('limit')).toBe('100');
    expect(result.current.data?.groups).toEqual([{id: 'group-1', name: 'Admins'}]);
  });

  it('lists nothing until the organization unit is known', () => {
    const {result} = renderHook(() => useGetGroupsForMapping({limit: 100}));

    expect(result.current.fetchStatus).toBe('idle');
    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
