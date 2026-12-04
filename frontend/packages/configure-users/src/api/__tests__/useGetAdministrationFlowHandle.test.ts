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

import {renderHook, waitFor} from '@thunderid/test-utils';
import {AdministrationFlowConfigKey} from '@thunderid/utils';
import {describe, it, expect, beforeEach, vi} from 'vitest';
import useGetAdministrationFlowHandle from '../useGetAdministrationFlowHandle';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({getServerUrl: () => 'https://api.test.com'}),
  };
});

describe('useGetAdministrationFlowHandle', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it.each([
    {
      name: 'the merged handle',
      section: {
        readOnly: {adminAttributeVerificationFlow: {defaultHandle: 'default-admin-attribute-verification-flow'}},
        merged: {adminAttributeVerificationFlow: {defaultHandle: 'custom-verification-flow'}},
      },
      expected: 'custom-verification-flow',
    },
    {name: 'an empty handle when none is set', section: {merged: {}}, expected: ''},
  ])('reads $name from the flow section', async ({section, expected}) => {
    mockHttpRequest.mockResolvedValue({data: section});

    const {result} = renderHook(() =>
      useGetAdministrationFlowHandle(AdministrationFlowConfigKey.ADMIN_ATTRIBUTE_VERIFICATION, true),
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBe(expected);
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://api.test.com/server-config/flow', method: 'GET'}),
    );
  });

  it('reads the flow section once for every action on the page', async () => {
    mockHttpRequest.mockResolvedValue({
      data: {
        merged: {
          adminAttributeVerificationFlow: {defaultHandle: 'verification-flow'},
          adminUserCredentialResetFlow: {defaultHandle: 'reset-flow'},
        },
      },
    });

    const {result} = renderHook(() => ({
      verification: useGetAdministrationFlowHandle(AdministrationFlowConfigKey.ADMIN_ATTRIBUTE_VERIFICATION, true),
      reset: useGetAdministrationFlowHandle(AdministrationFlowConfigKey.ADMIN_USER_CREDENTIAL_RESET, true),
    }));

    await waitFor(() => expect(result.current.reset.isSuccess).toBe(true));
    expect(result.current.verification.data).toBe('verification-flow');
    expect(result.current.reset.data).toBe('reset-flow');
    expect(mockHttpRequest).toHaveBeenCalledTimes(1);
  });

  it('reads nothing when disabled', () => {
    renderHook(() => useGetAdministrationFlowHandle(AdministrationFlowConfigKey.ADMIN_ATTRIBUTE_VERIFICATION, false));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
