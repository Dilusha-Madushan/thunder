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
import {describe, it, expect, beforeEach, vi} from 'vitest';
import useGetNotificationTemplate from '../useGetNotificationTemplate';

const {mockHttpRequest} = vi.hoisted(() => ({mockHttpRequest: vi.fn()}));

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

describe('useGetNotificationTemplate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches a single template by channel and id', async () => {
    const tmpl = {id: 'tmpl-1', handle: 'otp', displayName: 'OTP', content: {subject: 's', body: 'b'}};
    mockHttpRequest.mockResolvedValueOnce({data: tmpl});

    const {result} = renderHook(() => useGetNotificationTemplate('email', 'tmpl-1'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/notification-templates/email/templates/tmpl-1',
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    });
    expect(result.current.data).toEqual(tmpl);
  });

  it('is disabled (no request) when no id is provided', () => {
    const {result} = renderHook(() => useGetNotificationTemplate('email', ''));

    expect(mockHttpRequest).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe('idle');
  });
});
