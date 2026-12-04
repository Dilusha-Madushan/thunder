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
import {describe, it, expect, beforeEach, vi} from 'vitest';
import type {ProjectListResponse} from '../../models/project';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({
    http: {request: mockHttpRequest},
  }),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: () => 'https://localhost:8090'}),
  };
});

const {default: useGetProjects} = await import('../useGetProjects');

describe('useGetProjects', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('reads the projects from the project API', async () => {
    const projects: ProjectListResponse = {
      totalResults: 1,
      startIndex: 1,
      count: 1,
      projects: [
        {
          id: 'p1',
          handle: 'shop',
          displayName: 'Shop',
          createdAt: '2026-10-01T00:00:00Z',
        },
      ],
    };
    mockHttpRequest.mockResolvedValue({data: projects});

    const {result} = renderHook(() => useGetProjects());

    await waitFor(() => expect(result.current.data).toEqual(projects));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://localhost:8090/projects?limit=100&offset=0', method: 'GET'}),
    );
  });

  it('loads every page of projects', async () => {
    const project = (n: number) => ({
      id: `p${n}`,
      handle: `project-${n}`,
      displayName: `Project ${n}`,

      createdAt: '2026-10-01T00:00:00Z',
    });
    const firstPage = Array.from({length: 100}, (_, i) => project(i + 1));
    mockHttpRequest
      .mockResolvedValueOnce({data: {totalResults: 101, startIndex: 1, count: 100, projects: firstPage}})
      .mockResolvedValueOnce({data: {totalResults: 101, startIndex: 101, count: 1, projects: [project(101)]}});

    const {result} = renderHook(() => useGetProjects());

    await waitFor(() => expect(result.current.data?.projects).toHaveLength(101));
    expect(result.current.data?.totalResults).toBe(101);
    expect(mockHttpRequest).toHaveBeenCalledTimes(2);
    expect(mockHttpRequest).toHaveBeenLastCalledWith(
      expect.objectContaining({url: 'https://localhost:8090/projects?limit=100&offset=100'}),
    );
  });

  it('does not retry a failed read', async () => {
    mockHttpRequest.mockRejectedValue(new Error('Forbidden'));

    const {result} = renderHook(() => useGetProjects());

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledTimes(1);
  });
});
