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
import {describe, it, expect, beforeEach, vi} from 'vitest';
import ProjectQueryKeys from '../../constants/project-query-keys';
import type {Project, ProjectListResponse} from '../../models/project';
import useUpdateProject from '../useUpdateProject';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/contexts')>()),
  useConfig: () => ({getServerUrl: () => 'https://localhost:8090'}),
  useToast: () => ({showToast: vi.fn()}),
}));

const other: Project = {id: 'p1', handle: 'shop', displayName: 'Shop', managedTypes: [], createdAt: '2026-10-01'};
const before: Project = {
  id: 'p2',
  handle: 'support',
  displayName: 'Support',
  managedTypes: ['app'],
  createdAt: '2026-10-02',
};
const after: Project = {...before, managedTypes: ['app', 'flow']};

describe('useUpdateProject', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('puts the project and replaces it in the project list straight away', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: after}).mockReturnValue(new Promise(() => null));
    const {result, queryClient} = renderHook(() => useUpdateProject());
    queryClient.setQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS], {
      totalResults: 2,
      startIndex: 1,
      count: 2,
      projects: [other, before],
    });

    result.current.mutate({id: 'p2', data: {displayName: 'Support', managedTypes: ['app', 'flow']}});

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://localhost:8090/projects/p2',
        method: 'PUT',
        data: {displayName: 'Support', managedTypes: ['app', 'flow']},
      }),
    );
    expect(queryClient.getQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS])?.projects).toEqual([
      other,
      after,
    ]);
  });
});
