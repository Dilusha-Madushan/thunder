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
import type {TemplateListResponse} from '../../models/responses';
import useGetNotificationTemplates from '../useGetNotificationTemplates';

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

const listResponse = (): {data: TemplateListResponse} => ({
  data: {
    totalResults: 1,
    startIndex: 1,
    count: 1,
    templates: [{id: 'id-1', handle: 'otp', displayName: 'OTP'}],
  },
});

describe('useGetNotificationTemplates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requests the channel collection with default pagination', async () => {
    mockHttpRequest.mockResolvedValueOnce(listResponse());

    const {result} = renderHook(() => useGetNotificationTemplates('email'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/notification-templates/email/templates?limit=30&offset=0',
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    });
  });

  it('forwards custom limit and offset to the query string', async () => {
    mockHttpRequest.mockResolvedValueOnce(listResponse());

    const {result} = renderHook(() => useGetNotificationTemplates('sms', {limit: 10, offset: 20}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/notification-templates/sms/templates?limit=10&offset=20',
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    });
  });

  it("lists only a project's templates when given one", async () => {
    mockHttpRequest.mockResolvedValueOnce(listResponse());

    const {result} = renderHook(() => useGetNotificationTemplates('email', {projectId: 'project-1'}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/notification-templates/email/templates?limit=30&offset=0&projectId=project-1',
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    });
  });

  it("also lists every project's templates when asked", async () => {
    mockHttpRequest.mockResolvedValueOnce(listResponse());

    const {result} = renderHook(() => useGetNotificationTemplates('email', {includeAll: true}));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockHttpRequest).toHaveBeenCalledWith({
      url: 'https://api.test.com/notification-templates/email/templates?limit=30&offset=0&includeAll=true',
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    });
  });

  it('surfaces an error when the request fails', async () => {
    mockHttpRequest.mockRejectedValueOnce(new Error('List failed'));

    const {result} = renderHook(() => useGetNotificationTemplates('email'));

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });
});
