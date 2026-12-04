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
import useCreateProject from '../useCreateProject';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/contexts')>()),
  useConfig: () => ({getServerUrl: () => 'https://localhost:8090'}),
  useToast: () => ({showToast: vi.fn()}),
}));

const existing: Project = {
  id: 'p1',
  handle: 'shop',
  displayName: 'Shop',
  createdAt: '2026-10-01T00:00:00Z',
};

const created: Project = {
  id: 'p2',
  handle: 'support',
  displayName: 'Support',
  createdAt: '2026-10-02T00:00:00Z',
};

describe('useCreateProject', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('adds the created project to the project list straight away', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: created}).mockReturnValue(new Promise(() => null));
    const {result, queryClient} = renderHook(() => useCreateProject());
    queryClient.setQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS], {
      totalResults: 1,
      startIndex: 1,
      count: 1,
      projects: [existing],
    });

    result.current.mutate({handle: 'support', displayName: 'Support'});

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(queryClient.getQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS])).toEqual({
      totalResults: 2,
      startIndex: 1,
      count: 2,
      projects: [existing, created],
    });
  });

  it('does not add the project twice', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: created}).mockReturnValue(new Promise(() => null));
    const {result, queryClient} = renderHook(() => useCreateProject());
    const list: ProjectListResponse = {totalResults: 1, startIndex: 1, count: 1, projects: [created]};
    queryClient.setQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS], list);

    result.current.mutate({handle: 'support', displayName: 'Support'});

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(queryClient.getQueryData<ProjectListResponse>([ProjectQueryKeys.PROJECTS])).toEqual(list);
  });
});
