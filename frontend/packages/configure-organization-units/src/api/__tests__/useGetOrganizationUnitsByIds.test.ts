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
import useGetOrganizationUnitsByIds from '../useGetOrganizationUnitsByIds';

const mockHttpRequest = vi.fn();
vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({getServerUrl: () => 'https://localhost:8090'})};
});

describe('useGetOrganizationUnitsByIds', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset();
  });

  it('fetches each unit once and maps it by id', async () => {
    mockHttpRequest.mockImplementation(({url}: {url: string}) => {
      const id = url.split('/').pop()!;
      return Promise.resolve({data: {id, handle: id, name: `Unit ${id}`}});
    });

    const {result} = renderHook(() => useGetOrganizationUnitsByIds(['a', 'b', 'a']));

    await waitFor(() => expect(result.current.size).toBe(2));
    expect(result.current.get('a')?.name).toBe('Unit a');
    expect(mockHttpRequest).toHaveBeenCalledTimes(2);
  });

  it('leaves out units that fail to load', async () => {
    mockHttpRequest.mockImplementation(({url}: {url: string}) =>
      url.endsWith('/bad')
        ? Promise.reject(new Error('missing'))
        : Promise.resolve({data: {id: 'good', handle: 'good', name: 'Good'}}),
    );

    const {result} = renderHook(() => useGetOrganizationUnitsByIds(['good', 'bad']));

    await waitFor(() => expect(result.current.get('good')?.name).toBe('Good'));
    expect(result.current.has('bad')).toBe(false);
  });
});
