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
import useConnectionMeta from '../useConnectionMeta';

const mockHttpRequest = vi.fn();

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({http: {request: mockHttpRequest}}),
}));
vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({getServerUrl: () => 'https://localhost:8090'})};
});

const SMTP_META = {
  vendor: 'email-smtp',
  authentication: {
    methods: [
      {type: 'none', displayName: 'None', fields: []},
      {
        type: 'basic',
        displayName: 'Username and Password',
        fields: [
          {key: 'username', type: 'string', required: true, displayName: 'Username'},
          {key: 'password', type: 'string', required: true, credential: true, displayName: 'Password'},
        ],
      },
    ],
  },
};

describe('useConnectionMeta', () => {
  beforeEach(() => {
    mockHttpRequest.mockReset().mockResolvedValue({data: {vendors: [SMTP_META]}});
  });

  afterEach(() => vi.clearAllMocks());

  it('requests the metadata filtered to the given vendor', async () => {
    const {result} = renderHook(() => useConnectionMeta('email-smtp'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockHttpRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://localhost:8090/connections/meta?vendor=email-smtp',
        method: 'GET',
      }),
    );
  });

  // The server answers with a list in both modes, so the hook unwraps the requested vendor's entry
  // and callers read its methods directly.
  it("unwraps the requested vendor's entry from the list", async () => {
    const {result} = renderHook(() => useConnectionMeta('email-smtp'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(SMTP_META);
    expect(result.current.data?.authentication.methods[1].fields?.map((field) => field.key)).toEqual([
      'username',
      'password',
    ]);
  });

  it('yields no entry when the server does not describe the vendor', async () => {
    mockHttpRequest.mockResolvedValue({data: {vendors: []}});
    const {result} = renderHook(() => useConnectionMeta('email-smtp'));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toBeUndefined();
  });

  it('does not request anything without a vendor', () => {
    renderHook(() => useConnectionMeta(undefined));

    expect(mockHttpRequest).not.toHaveBeenCalled();
  });
});
