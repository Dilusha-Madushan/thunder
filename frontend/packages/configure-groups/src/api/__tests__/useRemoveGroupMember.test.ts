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

import {waitFor} from '@testing-library/react';
import {AdministrationModes} from '@thunderid/contexts';
import {renderHook} from '@thunderid/test-utils';
import {describe, it, expect, beforeEach, afterEach, vi} from 'vitest';
import GroupQueryKeys from '../../constants/group-query-keys';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({
    http: {request: mockHttpRequest},
  }),
}));

const mockGetServerUrl = vi.fn<() => string>(() => 'https://localhost:8090');
vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: mockGetServerUrl}),
    useAdministrationOperation: () => administrationOperation,
  };
});

// How the console says this operation runs. A console that declares nothing gets the flow mode.
let administrationOperation: unknown = AdministrationModes.FLOW;

const {default: useRemoveGroupMember} = await import('../useRemoveGroupMember');

describe('useRemoveGroupMember', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    administrationOperation = AdministrationModes.FLOW;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should remove the member through the endpoint', async () => {
    mockHttpRequest.mockResolvedValue({});
    const {result} = renderHook(() => useRemoveGroupMember());

    result.current.mutate({
      groupId: 'g1',
      member: {id: 'u1', type: 'user'},
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://localhost:8090/groups/g1/members/remove',
        method: 'POST',
        data: {members: [{id: 'u1', type: 'user'}]},
      }),
    );
  });

  it('should handle error', async () => {
    mockHttpRequest.mockRejectedValue(new Error('Failed to remove'));
    const {result} = renderHook(() => useRemoveGroupMember());

    result.current.mutate({groupId: 'g1', member: {id: 'u1', type: 'user'}});

    await waitFor(() => {
      expect(result.current.error?.message).toBe('Failed to remove');
    });
  });

  it('should refresh only the member list when the removal fails', async () => {
    mockHttpRequest.mockRejectedValue(new Error('Failed to remove'));
    const {result, queryClient} = renderHook(() => useRemoveGroupMember());
    const invalidateQueriesSpy = vi.spyOn(queryClient, 'invalidateQueries');

    result.current.mutate({groupId: 'g1', member: {id: 'u1', type: 'user'}});

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({queryKey: [GroupQueryKeys.GROUP_MEMBERS, 'g1']});
    expect(invalidateQueriesSpy).not.toHaveBeenCalledWith({queryKey: [GroupQueryKeys.GROUP, 'g1']});
  });

  describe('when the console declares how the removal runs', () => {
    it('removes through the endpoint when the console says native', async () => {
      administrationOperation = AdministrationModes.NATIVE;
      mockHttpRequest.mockResolvedValue({});
      const {result} = renderHook(() => useRemoveGroupMember());

      result.current.mutate({groupId: 'g1', member: {id: 'u1', type: 'user'}});

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      const urls = mockHttpRequest.mock.calls.map(([config]: [{url: string}]) => config.url);
      expect(urls).toEqual(['https://localhost:8090/groups/g1/members/remove']);
    });

    it('calls the function the console supplied', async () => {
      const removed: unknown[] = [];
      administrationOperation = (variables: unknown): Promise<void> => {
        removed.push(variables);
        return Promise.resolve();
      };
      const variables = {groupId: 'g1', member: {id: 'u1', type: 'user' as const}};
      const {result} = renderHook(() => useRemoveGroupMember());

      result.current.mutate(variables);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(removed).toEqual([variables]);
      expect(mockHttpRequest).not.toHaveBeenCalled();
    });
  });
});
