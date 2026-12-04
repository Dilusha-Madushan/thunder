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
import useGetCodingAgentPrompt from '../useGetCodingAgentPrompt';

const mockFetch = vi.fn();

describe('useGetCodingAgentPrompt', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the prompt as written, with its placeholders unfilled', async () => {
    mockFetch.mockResolvedValue({ok: true, status: 200, text: () => Promise.resolve('Use {{clientId}}')});

    const {result} = renderHook(() => useGetCodingAgentPrompt('https://example.com/prompts/react.txt'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(mockFetch).toHaveBeenCalledWith('https://example.com/prompts/react.txt');
    expect(result.current.data).toBe('Use {{clientId}}');
  });

  it('fails when the docs site does not return the prompt', async () => {
    mockFetch.mockResolvedValue({ok: false, status: 404, text: () => Promise.resolve('')});

    const {result} = renderHook(() => useGetCodingAgentPrompt('https://example.com/prompts/react.txt'));

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });

  it('does not fetch without a prompt URL', () => {
    renderHook(() => useGetCodingAgentPrompt(undefined));

    expect(mockFetch).not.toHaveBeenCalled();
  });
});
