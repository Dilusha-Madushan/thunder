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

import {renderHook} from '@thunderid/test-utils';
import {describe, expect, it, vi} from 'vitest';
import useGatewayErrorTranslator from '../useGatewayErrorTranslator';
import useGatewayRoutes, {defaultGatewayRoutePaths} from '../useGatewayRoutes';

const mockUseRoutes = vi.fn<() => Record<string, unknown>>(() => ({}));
vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useRoutes: () => mockUseRoutes()};
});

const mockNavigate = vi.fn();
vi.mock('react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router')>()),
  useNavigate: () => mockNavigate,
}));

describe('useGatewayRoutes', () => {
  it('falls back to the package defaults', () => {
    const {result} = renderHook(() => useGatewayRoutes());

    expect(result.current).toBe(defaultGatewayRoutePaths.gateways);
    expect(result.current.list()).toBe('/gateways');
    expect(result.current.detail('gw-1')).toBe('/gateways/gw-1');
  });

  it('prefers the paths the host supplies', () => {
    const hostPaths = {list: () => '/gateways', detail: (id: string) => `/gateways/${id}`};
    mockUseRoutes.mockReturnValue({gateways: hostPaths});

    const {result} = renderHook(() => useGatewayRoutes());

    expect(result.current).toBe(hostPaths);
  });
});

describe('useGatewayErrorTranslator', () => {
  it('resolves bare keys in the gateways namespace and keeps explicit namespaces', () => {
    const {result} = renderHook(() => useGatewayErrorTranslator());

    expect(result.current('errors.GTW-1012', {defaultValue: ''})).toMatch(/declared in a file/);
    expect(result.current('common:actions.cancel', {defaultValue: 'x'})).toBe('Cancel');
  });

  it('maps an apply refused for missing values', () => {
    const {result} = renderHook(() => useGatewayErrorTranslator());

    expect(result.current('errors.GTW-1017', {defaultValue: ''})).toMatch(/missing variables or secrets/);
  });
});
