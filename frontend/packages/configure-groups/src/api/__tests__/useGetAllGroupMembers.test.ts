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
import type {MemberListResponse} from '../../models/group';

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

const {default: useGetAllGroupMembers} = await import('../useGetAllGroupMembers');

describe('useGetAllGroupMembers', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockGetServerUrl.mockReturnValue('https://localhost:8090');
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('fetches and combines every member page', async () => {
    const firstPage: MemberListResponse = {
      totalResults: 101,
      startIndex: 1,
      count: 100,
      members: Array.from({length: 100}, (_, index) => ({id: `member-${index}`, type: 'user' as const})),
    };
    const secondPage: MemberListResponse = {
      totalResults: 101,
      startIndex: 101,
      count: 1,
      members: [{id: 'member-100', type: 'user'}],
    };
    mockHttpRequest.mockResolvedValueOnce({data: firstPage}).mockResolvedValueOnce({data: secondPage});

    const {result} = renderHook(() => useGetAllGroupMembers('g1'));

    await waitFor(() => {
      expect(result.current.data?.members).toHaveLength(101);
    });

    expect(mockHttpRequest).toHaveBeenCalledTimes(2);
    expect(mockHttpRequest).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        url: 'https://localhost:8090/groups/g1/members?limit=100&offset=0&include=display',
      }),
    );
    expect(mockHttpRequest).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        url: 'https://localhost:8090/groups/g1/members?limit=100&offset=100&include=display',
      }),
    );
  });

  it('does not fetch when groupId is undefined', () => {
    const {result} = renderHook(() => useGetAllGroupMembers(undefined));

    expect(result.current.fetchStatus).toBe('idle');
    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
