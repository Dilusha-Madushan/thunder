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
import type {CspConfigResponse} from '../../models/responses';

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

const {default: useUpdateCspConfig} = await import('../useUpdateCspConfig');

describe('useUpdateCspConfig', () => {
  const mockResponse: CspConfigResponse = {
    readOnly: {reportOnly: false},
    writable: {directives: {'img-src': ["'self'", 'https://cdn.example.com']}},
    merged: {reportOnly: false, directives: {'img-src': ["'self'", 'https://cdn.example.com']}},
  };

  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('PUTs the writable value to /server-config/csp', async () => {
    mockHttpRequest.mockResolvedValue({data: mockResponse});
    const {result} = renderHook(() => useUpdateCspConfig());

    result.current.mutate({data: {directives: {'img-src': ["'self'", 'https://cdn.example.com']}}});

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://localhost:8090/server-config/csp',
        method: 'PUT',
        data: {directives: {'img-src': ["'self'", 'https://cdn.example.com']}},
      }),
    );
  });

  it('writes the returned config into the query cache on success', async () => {
    mockHttpRequest.mockResolvedValue({data: mockResponse});
    const {result, queryClient} = renderHook(() => useUpdateCspConfig());

    result.current.mutate({data: {directives: {'img-src': ["'self'", 'https://cdn.example.com']}}});

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(queryClient.getQueryData(['server-config', 'csp'])).toEqual(mockResponse);
  });

  it('keeps the saved config when a refetch that started before the save finishes after it', async () => {
    mockHttpRequest.mockResolvedValue({data: mockResponse});
    const {result, queryClient} = renderHook(() => useUpdateCspConfig());
    let finishRefetch: (value: CspConfigResponse) => void = () => undefined;
    queryClient
      .fetchQuery({
        queryKey: ['server-config', 'csp'],
        queryFn: () =>
          new Promise<CspConfigResponse>((resolve) => {
            finishRefetch = resolve;
          }),
      })
      .catch(() => undefined);

    result.current.mutate({data: {directives: {'img-src': ["'self'", 'https://cdn.example.com']}}});
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    finishRefetch({readOnly: {}, writable: {}, merged: {}});
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });

    expect(queryClient.getQueryData(['server-config', 'csp'])).toEqual(mockResponse);
  });

  it('surfaces update errors', async () => {
    mockHttpRequest.mockRejectedValue(new Error('nope'));
    const {result} = renderHook(() => useUpdateCspConfig());

    result.current.mutate({data: {}});

    await waitFor(() => {
      expect(result.current.error?.message).toBe('nope');
    });
  });
});
