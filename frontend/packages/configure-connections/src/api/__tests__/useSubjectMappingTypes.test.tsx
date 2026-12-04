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
import useSubjectMappingTypes from '../useSubjectMappingTypes';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

const mockGetServerUrl = vi.fn<() => string>(() => 'https://localhost:8090');
vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: mockGetServerUrl}),
  };
});

describe('useSubjectMappingTypes', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockGetServerUrl.mockReturnValue('https://localhost:8090');
  });

  it('loads every user-type and agent-type page', async () => {
    mockHttpRequest.mockImplementation((request: {url: string}) => {
      const url = new URL(request.url);
      const offset = url.searchParams.get('offset');
      const path = url.pathname;
      if (path === '/user-types' && offset === '0') {
        return Promise.resolve({
          data: {totalResults: 101, types: [{id: 'user-1', handle: 'employee', displayName: 'Employee'}]},
        });
      }
      if (path === '/user-types' && offset === '100') {
        return Promise.resolve({
          data: {totalResults: 101, types: [{id: 'user-2', handle: 'customer', displayName: 'Customer'}]},
        });
      }
      if (path === '/agent-types' && offset === '0') {
        return Promise.resolve({
          data: {totalResults: 101, types: [{id: 'agent-1', handle: 'assistant', displayName: 'Assistant'}]},
        });
      }
      if (path === '/agent-types' && offset === '100') {
        return Promise.resolve({
          data: {totalResults: 101, types: [{id: 'agent-2', handle: 'default', displayName: 'Default'}]},
        });
      }
      throw new Error(`Unexpected subject type request: ${request.url}`);
    });

    const {result} = renderHook(() => useSubjectMappingTypes());

    await waitFor(() => {
      expect(result.current.data).toEqual({
        userTypes: [
          {id: 'user-1', handle: 'employee', displayName: 'Employee', category: 'user'},
          {id: 'user-2', handle: 'customer', displayName: 'Customer', category: 'user'},
        ],
        agentTypes: [
          {id: 'agent-1', handle: 'assistant', displayName: 'Assistant', category: 'agent'},
          {id: 'agent-2', handle: 'default', displayName: 'Default', category: 'agent'},
        ],
      });
    });
    expect(mockHttpRequest).toHaveBeenCalledTimes(4);
  });
});
