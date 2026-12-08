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
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import type {ResourceServerListResponse} from '../../models/resource-server';
import useGetResourceServers from '../useGetResourceServers';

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

describe('useGetResourceServers', () => {
  const firstPageData: ResourceServerListResponse = {
    totalResults: 12,
    startIndex: 0,
    count: 10,
    resourceServers: [
      {id: 'rs-1', name: 'API One', identifier: 'https://api.one', ouId: 'ou-1', delimiter: ':', type: 'API'},
      {id: 'rs-2', name: 'API Two', identifier: 'https://api.two', ouId: 'ou-1', delimiter: ':', type: 'API'},
      ...Array.from({length: 8}, (_, index) => ({
        id: `rs-${index + 3}`,
        name: `API ${index + 3}`,
        identifier: `https://api.${index + 3}`,
        ouId: 'ou-1',
        delimiter: ':',
        type: 'API' as const,
      })),
    ],
  };

  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockGetServerUrl.mockReturnValue('https://localhost:8090');
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should list only the resource servers of the given project', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: firstPageData});

    const {result} = renderHook(() => useGetResourceServers({projectId: 'project-1'}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(callArgs.url).toContain('projectId=project-1');
  });

  it('should list only the resource servers the given organization unit owns', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: firstPageData});

    const {result} = renderHook(() => useGetResourceServers({ouId: 'ou-1'}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(new URL(callArgs.url as string).searchParams.get('filter')).toBe('ouId eq "ou-1"');
  });

  it('should ask for the resource servers of a project as well with includeAll', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: firstPageData});

    const {result} = renderHook(() => useGetResourceServers({includeAll: true}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(new URL(callArgs.url as string).searchParams.get('includeAll')).toBe('true');
  });

  it('should not fetch while disabled', () => {
    renderHook(() => useGetResourceServers({enabled: false}));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });

  it('should list every resource server without a project', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: firstPageData});

    const {result} = renderHook(() => useGetResourceServers());

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(callArgs.url).not.toContain('projectId');
  });

  it('should keep previous page data while fetching the next page', async () => {
    const nextPageData: ResourceServerListResponse = {
      totalResults: 12,
      startIndex: 10,
      count: 2,
      resourceServers: [
        {
          id: 'rs-11',
          name: 'API Eleven',
          identifier: 'https://api.eleven',
          ouId: 'ou-1',
          delimiter: ':',
          type: 'API',
        },
        {
          id: 'rs-12',
          name: 'API Twelve',
          identifier: 'https://api.twelve',
          ouId: 'ou-1',
          delimiter: ':',
          type: 'API',
        },
      ],
    };
    let resolveNextPage: ((value: {data: ResourceServerListResponse}) => void) | undefined;
    mockHttpRequest.mockImplementation((request: {url: string}): unknown => {
      if (request.url.includes('offset=0')) {
        return Promise.resolve({data: firstPageData});
      }

      if (request.url.includes('offset=10')) {
        return new Promise((resolve) => {
          resolveNextPage = resolve;
        });
      }

      throw new Error(`Unexpected resource-server request: ${request.url}`);
    });

    const {result, rerender} = renderHook(({offset}: {offset: number}) => useGetResourceServers({limit: 10, offset}), {
      initialProps: {offset: 0},
    });

    await waitFor(() => {
      expect(result.current.data).toEqual(firstPageData);
    });

    rerender({offset: 10});

    expect(result.current.data).toEqual(firstPageData);
    expect(result.current.isFetching).toBe(true);
    await waitFor(() => {
      expect(mockHttpRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          url: 'https://localhost:8090/resource-servers?limit=10&offset=10',
        }),
      );
      expect(resolveNextPage).toBeDefined();
    });

    if (!resolveNextPage) {
      throw new Error('The next-page request was not captured');
    }
    resolveNextPage({data: nextPageData});

    await waitFor(() => {
      expect(result.current.isFetching).toBe(false);
      expect(result.current.data).toEqual(nextPageData);
    });
  });
});
