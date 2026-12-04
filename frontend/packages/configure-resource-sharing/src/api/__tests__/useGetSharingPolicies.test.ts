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

import {waitFor, renderHook} from '@thunderid/test-utils';
import {describe, it, expect, beforeEach, vi} from 'vitest';
import type {SharingPolicy} from '../../models/sharing-policy';
import useGetSharingPolicies from '../useGetSharingPolicies';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({getServerUrl: () => 'https://localhost:8090'})};
});

const policy = (id: string): SharingPolicy => ({id, stage: 'reshare', version: 1});

describe('useGetSharingPolicies', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('follows pagination until every policy is read', async () => {
    mockHttpRequest
      .mockResolvedValueOnce({data: {totalResults: 3, startIndex: 1, count: 2, policies: [policy('a'), policy('b')]}})
      .mockResolvedValueOnce({data: {totalResults: 3, startIndex: 3, count: 1, policies: [policy('c')]}});

    const {result} = renderHook(() => useGetSharingPolicies('applications/app-1'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((p) => p.id)).toEqual(['a', 'b', 'c']);
    expect(mockHttpRequest).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({url: 'https://localhost:8090/applications/app-1/sharing-policies?offset=2'}),
    );
  });

  it('stops at an empty page even if the total says otherwise', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: {totalResults: 5, startIndex: 1, count: 0, policies: []}});

    const {result} = renderHook(() => useGetSharingPolicies('applications/app-1'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([]);
    expect(mockHttpRequest).toHaveBeenCalledTimes(1);
  });

  it('does not fetch when disabled', () => {
    renderHook(() => useGetSharingPolicies('applications/app-1', false));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });

  it('exposes a failed read', async () => {
    mockHttpRequest.mockRejectedValue(new Error('down'));

    const {result} = renderHook(() => useGetSharingPolicies('applications/app-1'));

    await waitFor(() => expect(result.current.isError).toBe(true), {timeout: 5000});
  });
});
