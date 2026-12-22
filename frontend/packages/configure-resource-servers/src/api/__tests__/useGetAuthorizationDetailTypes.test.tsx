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
import {beforeEach, describe, expect, it, vi} from 'vitest';
import type {AuthorizationDetailTypeListResponse} from '../../models/authorization-detail-type';
import useGetAuthorizationDetailTypes from '../useGetAuthorizationDetailTypes';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: () => 'https://localhost:8090'}),
  };
});

describe('useGetAuthorizationDetailTypes', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('fetches the first page of the types', async () => {
    const data: AuthorizationDetailTypeListResponse = {
      totalResults: 1,
      startIndex: 0,
      count: 1,
      types: [
        {
          id: 'type-1',
          type: 'payment_initiation',
          name: 'Payment initiation',
          version: 1,
          schema: {type: 'object', properties: {}},
          reuse: true,
        },
      ],
      links: [],
    };
    mockHttpRequest.mockResolvedValue({data});

    const {result} = renderHook(() => useGetAuthorizationDetailTypes());

    await waitFor(() => expect(result.current.data).toEqual(data));
    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://localhost:8090/authorization-detail-types?limit=100&offset=0',
      method: 'GET',
    });
  });

  it("fetches a project's types when a project is given", async () => {
    mockHttpRequest.mockResolvedValue({data: {totalResults: 0, startIndex: 0, count: 0, types: [], links: []}});

    const {result} = renderHook(() => useGetAuthorizationDetailTypes({limit: 10, projectId: 'project-1'}));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://localhost:8090/authorization-detail-types?limit=10&offset=0&projectId=project-1',
      method: 'GET',
    });
  });

  it('fetches the types of every project when includeAll is set', async () => {
    mockHttpRequest.mockResolvedValue({data: {totalResults: 0, startIndex: 0, count: 0, types: [], links: []}});

    const {result} = renderHook(() => useGetAuthorizationDetailTypes({includeAll: true}));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://localhost:8090/authorization-detail-types?limit=100&offset=0&includeAll=true',
      method: 'GET',
    });
  });
});
