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
import {afterEach, describe, expect, it, vi} from 'vitest';
import useIsIdJagAcceptanceUnavailable from '../useIsIdJagAcceptanceUnavailable';

const {mockUseAuthorizationServerMetadata} = vi.hoisted(() => ({mockUseAuthorizationServerMetadata: vi.fn()}));

vi.mock('../../api/useAuthorizationServerMetadata', () => ({
  default: mockUseAuthorizationServerMetadata,
}));

const ID_JAG_PROFILE = 'urn:ietf:params:oauth:grant-profile:id-jag';
const JWT_BEARER = 'urn:ietf:params:oauth:grant-type:jwt-bearer';

const mockServerMetadata = (data: unknown, state: {isLoading?: boolean; isError?: boolean} = {}): void => {
  mockUseAuthorizationServerMetadata.mockReturnValue({data, ...state});
};

describe('useIsIdJagAcceptanceUnavailable', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be true when the metadata has loaded without the grant profiles field', () => {
    mockServerMetadata({grant_types_supported: ['authorization_code']});

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(true);
  });

  it('should be true when the metadata lists other grant profiles only', () => {
    mockServerMetadata({
      grant_types_supported: ['authorization_code', JWT_BEARER],
      authorization_grant_profiles_supported: ['urn:example:profile'],
    });

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(true);
  });

  it('should be false when the metadata lists the ID-JAG grant profile', () => {
    mockServerMetadata({
      grant_types_supported: ['authorization_code', JWT_BEARER],
      authorization_grant_profiles_supported: [ID_JAG_PROFILE],
    });

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(false);
  });

  it('should be false while the metadata is loading', () => {
    mockServerMetadata(undefined, {isLoading: true});

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(false);
  });

  it('should be false when the metadata failed to load', () => {
    mockServerMetadata(undefined, {isError: true});

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(false);
  });

  it('should be false when the metadata carries no grant types list', () => {
    mockServerMetadata({issuer: 'https://localhost:8090'});

    const {result} = renderHook(() => useIsIdJagAcceptanceUnavailable());

    expect(result.current).toBe(false);
  });
});
