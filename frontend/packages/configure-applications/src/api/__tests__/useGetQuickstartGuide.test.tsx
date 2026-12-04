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
import useGetQuickstartGuide from '../useGetQuickstartGuide';

const mockFetch = vi.fn();

describe('useGetQuickstartGuide', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches the Markdown export of the docs page and returns its steps', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve('## Create an Application\n\nCreate it.\n\n## Install the SDK\n\nInstall it.'),
    });

    const {result} = renderHook(() => useGetQuickstartGuide('https://example.com/docs/react/'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(mockFetch).toHaveBeenCalledWith('https://example.com/docs/react.md');
    expect(result.current.data).toEqual({
      steps: [{title: 'Install the SDK', blocks: [{type: 'paragraph', text: 'Install it.'}]}],
      sample: null,
    });
  });

  it('returns the steps for the choices given, of a page written for several', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      text: () =>
        Promise.resolve(
          '## Register an Agent\n\nAdd it.\n\n## Run the Agent\n\n<!-- variant mode=own -->\n\nRun it alone.\n\n<!-- /variant -->\n\n<!-- variant mode=obo -->\n\nRun it for a user.\n\n<!-- /variant -->',
        ),
    });

    const {result} = renderHook(() =>
      useGetQuickstartGuide('https://example.com/docs/langchain/', undefined, {mode: 'obo'}),
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data?.steps).toEqual([
      {title: 'Run the Agent', blocks: [{type: 'paragraph', text: 'Run it for a user.'}]},
    ]);
  });

  it('returns null for a page that is not a quickstart', async () => {
    mockFetch.mockResolvedValue({ok: true, status: 200, text: () => Promise.resolve('<!doctype html>')});

    const {result} = renderHook(() => useGetQuickstartGuide('https://example.com/docs/react'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data).toBeNull();
  });

  it('fails when the docs site does not return the page', async () => {
    mockFetch.mockResolvedValue({ok: false, status: 404, text: () => Promise.resolve('')});

    const {result} = renderHook(() => useGetQuickstartGuide('https://example.com/docs/react/'));

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });

  it('does not fetch without a docs URL', () => {
    renderHook(() => useGetQuickstartGuide(undefined));

    expect(mockFetch).not.toHaveBeenCalled();
  });
});
