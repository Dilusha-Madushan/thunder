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

import {useConfig} from '@thunderid/contexts';
import {renderHook, waitFor} from '@thunderid/test-utils';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import DesignQueryKeys from '../../constants/design-query-keys';
import type {LayoutListResponse} from '../../models/responses';
import useGetLayouts from '../useGetLayouts';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: vi.fn(),
  };
});

const layoutList: LayoutListResponse = {
  totalResults: 1,
  startIndex: 1,
  count: 1,
  layouts: [{id: 'layout-1', handle: 'centered', displayName: 'Centered', projectId: 'project-1', layout: null}],
  links: [],
};

describe('useGetLayouts', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    vi.mocked(useConfig).mockReturnValue({
      getServerUrl: () => 'https://api.test.com',
    } as unknown as ReturnType<typeof useConfig>);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('lists the layouts a page at a time', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: layoutList});

    const {result} = renderHook(() => useGetLayouts({limit: 10, offset: 20}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data).toEqual(layoutList);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(callArgs.url).toBe('https://api.test.com/design/layouts?limit=10&offset=20');
  });

  it("lists only the given project's layouts", async () => {
    mockHttpRequest.mockResolvedValueOnce({data: layoutList});

    const {result, queryClient} = renderHook(() => useGetLayouts({projectId: 'project-1'}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(callArgs.url).toContain('projectId=project-1');
    expect(
      queryClient.getQueryCache().findAll({queryKey: [DesignQueryKeys.LAYOUTS, {projectId: 'project-1'}]}),
    ).toHaveLength(1);
  });

  it('lists every layout without a project', async () => {
    mockHttpRequest.mockResolvedValueOnce({data: layoutList});

    renderHook(() => useGetLayouts());

    await waitFor(() => {
      expect(mockHttpRequest).toHaveBeenCalledTimes(1);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const callArgs = mockHttpRequest.mock.calls[0][0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(callArgs.url).not.toContain('projectId');
  });
});
