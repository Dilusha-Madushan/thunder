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

const {default: useDeleteResourceServer} = await import('../useDeleteResourceServer');

describe('useDeleteResourceServer', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('DELETEs the resource server', async () => {
    mockHttpRequest.mockResolvedValue({});
    const {result} = renderHook(() => useDeleteResourceServer());

    result.current.mutate('rs-1');

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://localhost:8090/resource-servers/rs-1', method: 'DELETE'}),
    );
  });

  it('refreshes the resource servers and the default resource server setting on success', async () => {
    mockHttpRequest.mockResolvedValue({});
    const {result, queryClient} = renderHook(() => useDeleteResourceServer());
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');

    result.current.mutate('rs-1');

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidate).toHaveBeenCalledWith({queryKey: ['resource-servers']});
    expect(invalidate).toHaveBeenCalledWith({queryKey: ['server-config', 'defaultResourceServer']});
  });

  it('leaves the cached default as it is when the delete fails', async () => {
    mockHttpRequest.mockRejectedValue(new Error('nope'));
    const {result, queryClient} = renderHook(() => useDeleteResourceServer());
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');

    result.current.mutate('rs-1');

    await waitFor(() => {
      expect(result.current.error?.message).toBe('nope');
    });

    expect(invalidate).not.toHaveBeenCalled();
  });
});
