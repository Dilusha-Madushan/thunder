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

import {act, renderHook, waitFor} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import AuthorizationDetailTypeQueryKeys from '../../constants/authorization-detail-type-query-keys';
import type {AuthorizationDetailType, AuthorizationDetailTypeRequest} from '../../models/authorization-detail-type';
import useCreateAuthorizationDetailType from '../useCreateAuthorizationDetailType';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

const mockShowToast = vi.fn();
vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: () => 'https://api.test.com'}),
    useToast: () => ({showToast: mockShowToast}),
  };
});

const request: AuthorizationDetailTypeRequest = {
  type: 'payment_initiation',
  name: 'Payment initiation',
  schema: {type: 'object', properties: {amount: {type: 'number'}}},
  reuse: false,
};

const created: AuthorizationDetailType = {id: 'type-1', version: 1, ...request};

describe('useCreateAuthorizationDetailType', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockShowToast.mockReset();
  });

  it('creates the type and returns it', async () => {
    mockHttpRequest.mockResolvedValue({data: created});
    const {result} = renderHook(() => useCreateAuthorizationDetailType());

    act(() => {
      result.current.mutate(request);
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(created);
    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/authorization-detail-types',
      method: 'POST',
      data: request,
    });
  });

  it('refreshes the list and confirms with a toast on success', async () => {
    mockHttpRequest.mockResolvedValue({data: created});
    const {result, queryClient} = renderHook(() => useCreateAuthorizationDetailType());
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');

    act(() => {
      result.current.mutate(request);
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: [AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPES],
    });
    expect(mockShowToast).toHaveBeenCalledWith('Authorization intent created successfully.', 'success');
  });

  it('leaves a failure to the caller, without a toast', async () => {
    const error = new Error('Conflict');
    mockHttpRequest.mockRejectedValue(error);
    const {result, queryClient} = renderHook(() => useCreateAuthorizationDetailType());
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');

    act(() => {
      result.current.mutate(request);
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBe(error);
    expect(invalidateQueries).not.toHaveBeenCalled();
    expect(mockShowToast).not.toHaveBeenCalled();
  });
});
