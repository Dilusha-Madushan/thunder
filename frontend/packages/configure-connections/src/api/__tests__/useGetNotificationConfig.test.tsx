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
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import type {NotificationConfigResponse} from '../../models/connection';
import useGetNotificationConfig from '../useGetNotificationConfig';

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

describe('useGetNotificationConfig', () => {
  const mockResponse: NotificationConfigResponse = {
    readOnly: {},
    writable: {defaultEmailSenderId: 'sm1'},
    merged: {defaultEmailSenderId: 'sm1'},
  };

  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  afterEach(() => vi.clearAllMocks());

  it('GETs the notification section', async () => {
    mockHttpRequest.mockResolvedValue({data: mockResponse});
    const {result} = renderHook(() => useGetNotificationConfig());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://localhost:8090/server-config/notification', method: 'GET'}),
    );
    expect(result.current.data).toEqual(mockResponse);
  });

  it('does not fetch when disabled', () => {
    renderHook(() => useGetNotificationConfig({enabled: false}));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });

  it('surfaces fetch errors', async () => {
    mockHttpRequest.mockRejectedValue(new Error('boom'));
    const {result} = renderHook(() => useGetNotificationConfig());

    await waitFor(() => expect(result.current.error?.message).toBe('boom'));
  });
});
