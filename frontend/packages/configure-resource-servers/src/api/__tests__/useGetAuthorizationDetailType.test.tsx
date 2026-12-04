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

import {act, waitFor} from '@testing-library/react';
import {renderHook} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import type {AuthorizationDetailType} from '../../models/authorization-detail-type';
import useGetAuthorizationDetailType from '../useGetAuthorizationDetailType';
import useUpdateAuthorizationDetailType from '../useUpdateAuthorizationDetailType';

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

describe('useGetAuthorizationDetailType', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('fetches the type by its id', async () => {
    const data: AuthorizationDetailType = {
      id: 'type-1',
      type: 'payment_initiation',
      name: 'Payment initiation',
      version: 1,
      schema: {type: 'object', properties: {}},
      reuse: false,
    };
    mockHttpRequest.mockResolvedValue({data});

    const {result} = renderHook(() => useGetAuthorizationDetailType('type-1'));

    await waitFor(() => expect(result.current.data).toEqual(data));
    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://localhost:8090/authorization-detail-types/type-1',
      method: 'GET',
    });
  });

  it('keeps the order of the fields a save or a refresh returns, even when only the order changed', async () => {
    const type = (properties: Record<string, unknown>): AuthorizationDetailType => ({
      id: 'type-1',
      type: 'payment_initiation',
      name: 'Payment initiation',
      version: 1,
      schema: {type: 'object', properties},
      reuse: false,
    });
    const before = type({amount: {type: 'number'}, payee: {type: 'string'}});
    const after = type({payee: {type: 'string'}, amount: {type: 'number'}});
    mockHttpRequest.mockResolvedValue({data: before});

    const {result} = renderHook(() => ({
      query: useGetAuthorizationDetailType('type-1'),
      update: useUpdateAuthorizationDetailType(),
    }));
    const order = (): string[] =>
      Object.keys((result.current.query.data?.schema as {properties: Record<string, unknown>}).properties);
    await waitFor(() => expect(result.current.query.data).toBeDefined());
    expect(order()).toEqual(['amount', 'payee']);

    mockHttpRequest.mockResolvedValue({data: after});
    await act(async () => {
      await result.current.update.mutateAsync({
        id: 'type-1',
        data: {type: 'payment_initiation', name: 'Payment initiation', schema: after.schema, reuse: false},
      });
    });
    expect(order(), 'the saved type as the server returned it').toEqual(['payee', 'amount']);
    expect(mockHttpRequest, 'the saved type is not fetched again').toHaveBeenCalledTimes(2);

    mockHttpRequest.mockResolvedValue({data: before});
    await act(async () => {
      await result.current.query.refetch();
    });
    expect(order()).toEqual(['amount', 'payee']);
  });

  it('does not fetch without an id', () => {
    const {result} = renderHook(() => useGetAuthorizationDetailType(''));

    expect(result.current.fetchStatus).toBe('idle');
    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
