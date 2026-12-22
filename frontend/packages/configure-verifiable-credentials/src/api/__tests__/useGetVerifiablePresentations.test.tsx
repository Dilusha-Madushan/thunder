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
import {beforeEach, describe, expect, it, vi} from 'vitest';
import useGetVerifiablePresentations from '../useGetVerifiablePresentations';

const {mockHttpRequest} = vi.hoisted(() => ({mockHttpRequest: vi.fn()}));

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({getServerUrl: () => 'https://api.test.com'})};
});

describe('useGetVerifiablePresentations', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
    mockHttpRequest.mockResolvedValue({data: [{id: 'vp-1', handle: 'pid', ouId: 'ou-1', vct: 'v', format: 'f'}]});
  });

  it('lists every presentation definition without a project', async () => {
    const {result} = renderHook(() => useGetVerifiablePresentations());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://api.test.com/openid4vp/presentation-definitions'}),
    );
  });

  it("lists only a project's presentation definitions when given one", async () => {
    const {result} = renderHook(() => useGetVerifiablePresentations('project-1'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://api.test.com/openid4vp/presentation-definitions?projectId=project-1'}),
    );
  });
  it('asks for the presentation definitions of every project when includeAll is set', async () => {
    const {result} = renderHook(() => useGetVerifiablePresentations(undefined, true));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({url: 'https://api.test.com/openid4vp/presentation-definitions?includeAll=true'}),
    );
  });
});
