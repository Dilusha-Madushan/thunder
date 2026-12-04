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
import useRemoveUserFromRole from '../useRemoveUserFromRole';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/contexts')>()),
  useConfig: () => ({getServerUrl: () => 'https://api.test.com'}),
}));

describe('useRemoveUserFromRole', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it("removes the user through the role's assignments", async () => {
    mockHttpRequest.mockResolvedValue({data: undefined});
    const {result} = renderHook(() => useRemoveUserFromRole());

    result.current.mutate({userId: 'user-1', roleId: 'role-1'});

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://api.test.com/roles/role-1/assignments/remove',
        method: 'POST',
        data: {assignments: [{id: 'user-1', type: 'user'}]},
      }),
    );
  });

  it('names the organization unit the assignment is made in', async () => {
    mockHttpRequest.mockResolvedValue({data: undefined});
    const {result} = renderHook(() => useRemoveUserFromRole());

    result.current.mutate({userId: 'user-1', roleId: 'role-1', ouId: 'ou-child'});

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({data: {ouId: 'ou-child', assignments: [{id: 'user-1', type: 'user'}]}}),
    );
  });

  it('fails when the role cannot be removed', async () => {
    mockHttpRequest.mockRejectedValue(new Error('forbidden'));
    const {result} = renderHook(() => useRemoveUserFromRole());

    result.current.mutate({userId: 'user-1', roleId: 'role-1'});

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
