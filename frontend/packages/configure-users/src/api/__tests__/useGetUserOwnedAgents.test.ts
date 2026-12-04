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

import {waitFor, renderHook} from '@thunderid/test-utils';
import {describe, it, expect, beforeEach, vi} from 'vitest';
import type {OwnedAgentListResponse} from '../../models/users';
import useGetUserOwnedAgents from '../useGetUserOwnedAgents';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({
    http: {
      request: mockHttpRequest,
    },
  }),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/contexts')>()),
  useConfig: () => ({
    getServerUrl: () => 'https://api.test.com',
  }),
}));

describe('useGetUserOwnedAgents', () => {
  const response: OwnedAgentListResponse = {
    totalResults: 1,
    count: 1,
    agents: [{id: 'agent-1', display: 'Claude Code', kind: 'personal-assistant'}],
  };

  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('lists the agents filtered by the user as owner', async () => {
    mockHttpRequest.mockResolvedValue({data: response});

    const {result} = renderHook(() => useGetUserOwnedAgents('user-1'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(response);

    const {url} = mockHttpRequest.mock.calls[0][0] as {url: string};
    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe('https://api.test.com/agents');
    expect(parsed.searchParams.get('filter')).toBe('owner eq "user-1"');
    expect(parsed.searchParams.get('limit')).toBe('100');
    expect(parsed.searchParams.get('include')).toBe('display');
  });

  it('does not fetch without a user ID', () => {
    renderHook(() => useGetUserOwnedAgents(''));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
