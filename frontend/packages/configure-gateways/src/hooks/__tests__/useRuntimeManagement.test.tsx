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
import {apiError, createHttpRouter, SERVER_URL, type HttpCall} from '../../__tests__/http';
import useRuntimeManagement from '../useRuntimeManagement';

const mockHttpRequest = vi.fn<(call: HttpCall) => Promise<unknown>>();
vi.mock('@thunderid/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/react')>();
  return {...actual, useThunderID: () => ({http: {request: mockHttpRequest}})};
});

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({getServerUrl: () => SERVER_URL})};
});

const dp = {id: 'gw-dp', name: 'dp', baseUrl: 'https://dp.example.com', isDefault: true};
const staging = {id: 'gw-staging', name: 'staging', baseUrl: 'https://staging.example.com'};

function answering(maxRuntimes: number | undefined, gateways: unknown[]): void {
  mockHttpRequest.mockImplementation(
    createHttpRouter({
      'GET /server-config/gateway': {merged: {maxRuntimes}},
      'GET /gateways': gateways,
    }),
  );
}

describe('useRuntimeManagement', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it.each([0, 1, undefined])('is off when the deployment may register %s runtimes', async (max) => {
    answering(max, [dp, staging]);
    const {result} = renderHook(() => useRuntimeManagement());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current).toMatchObject({
      mode: 'hidden',
      enabled: false,
      disabled: true,
      canRegister: false,
      hasDeployTarget: false,
    });
  });

  it('offers to add a runtime while only the default is registered', async () => {
    answering(2, [dp]);
    const {result} = renderHook(() => useRuntimeManagement());

    await waitFor(() => expect(result.current.mode).toBe('add'));
    expect(result.current).toMatchObject({
      enabled: true,
      disabled: false,
      canRegister: true,
      max: 2,
      hasDeployTarget: false,
    });
  });

  it('lists the runtimes, the default first, once there are two', async () => {
    answering(2, [staging, dp]);
    const {result} = renderHook(() => useRuntimeManagement());

    await waitFor(() => expect(result.current.mode).toBe('manage'));
    expect(result.current.runtimes.map((runtime) => runtime.id)).toEqual(['gw-dp', 'gw-staging']);
    expect(result.current.canRegister).toBe(false);
    expect(result.current.hasDeployTarget).toBe(true);
  });

  it('reports the failure, without saying it is off, when the limit cannot be read', async () => {
    mockHttpRequest.mockImplementation(async (call: HttpCall) => {
      if (call.url.endsWith('/server-config/gateway')) throw apiError(403);
      return createHttpRouter({'GET /gateways': [dp, staging]})(call);
    });
    const {result} = renderHook(() => useRuntimeManagement());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current).toMatchObject({
      mode: 'hidden',
      enabled: false,
      disabled: false,
      canRegister: true,
      isError: true,
    });
    expect(result.current.error).not.toBeNull();
  });

  it('reports the failure when the runtimes cannot be read, and reads them again on refetch', async () => {
    let failing = true;
    mockHttpRequest.mockImplementation(async (call: HttpCall) => {
      if (call.url.endsWith('/gateways') && failing) throw apiError(500);
      return createHttpRouter({'GET /server-config/gateway': {merged: {maxRuntimes: 2}}, 'GET /gateways': [dp]})(call);
    });
    const {result} = renderHook(() => useRuntimeManagement());

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.mode).toBe('hidden');

    failing = false;
    act(() => result.current.refetch());
    await waitFor(() => expect(result.current.mode).toBe('add'));
    expect(result.current.isError).toBe(false);
  });
});
