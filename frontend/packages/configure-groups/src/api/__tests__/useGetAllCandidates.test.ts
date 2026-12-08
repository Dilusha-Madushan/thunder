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
import {renderHook} from '@thunderid/test-utils';
import {describe, it, expect, beforeEach, afterEach, vi} from 'vitest';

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
  };
});

const {default: useGetAllCandidates} = await import('../useGetAllCandidates');

describe('useGetAllCandidates', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockGetServerUrl.mockReturnValue('https://localhost:8090');
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('fetches later pages so candidates are not lost after filtering', async () => {
    mockHttpRequest
      .mockResolvedValueOnce({
        data: {
          totalResults: 101,
          startIndex: 1,
          count: 100,
          users: Array.from({length: 100}, (_, index) => ({id: `existing-${index}`})),
        },
      })
      .mockResolvedValueOnce({
        data: {
          totalResults: 101,
          startIndex: 101,
          count: 1,
          users: [{id: 'available-user'}],
        },
      });

    const {result} = renderHook(() =>
      useGetAllCandidates<{id: string}>({path: '/users', itemsKey: 'users', enabled: true}),
    );

    await waitFor(() => {
      expect(result.current.data).toHaveLength(101);
    });

    expect(result.current.data).toContainEqual({id: 'available-user'});
    expect(mockHttpRequest).toHaveBeenCalledTimes(2);
    expect(mockHttpRequest).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        url: 'https://localhost:8090/users?limit=100&offset=100&include=display&includeAll=true',
      }),
    );
  });

  it('sends the filter on every page and keys the query by it', async () => {
    mockHttpRequest.mockResolvedValue({
      data: {totalResults: 1, startIndex: 1, count: 1, users: [{id: 'ou-user'}]},
    });

    const {result} = renderHook(() =>
      useGetAllCandidates<{id: string}>({path: '/users', itemsKey: 'users', enabled: true, filter: 'ouId eq "ou-1"'}),
    );

    await waitFor(() => {
      expect(result.current.data).toEqual([{id: 'ou-user'}]);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://localhost:8090/users?limit=100&offset=0&include=display&includeAll=true&filter=ouId+eq+%22ou-1%22',
      }),
    );
  });
});
