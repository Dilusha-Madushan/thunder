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
import useGetSampleRelease from '../useGetSampleRelease';

const mockFetch = vi.fn();
const releasesUrl = 'https://example.com/data/ecosystem-releases.json';

const respondWith = (body: unknown) =>
  mockFetch.mockResolvedValue({ok: true, status: 200, json: () => Promise.resolve(body)});

describe('useGetSampleRelease', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the sample's released archive", async () => {
    respondWith({
      releases: [
        {
          type: 'sdk',
          packageId: 'quickstarts/quickstart-react',
          assets: [{downloadUrl: 'https://example.com/sdk.zip'}],
        },
        {
          type: 'sample',
          packageId: 'quickstarts/quickstart-react',
          latestVersion: '1.0.0',
          assets: [
            {downloadUrl: 'https://example.com/react.tar.gz'},
            {downloadUrl: 'https://example.com/react.zip', sizeLabel: '48 KB'},
          ],
        },
      ],
    });

    const {result} = renderHook(() => useGetSampleRelease(releasesUrl, 'quickstarts/quickstart-react'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(mockFetch).toHaveBeenCalledWith(releasesUrl);
    expect(result.current.data).toEqual({
      downloadUrl: 'https://example.com/react.zip',
      sizeLabel: '48 KB',
      version: '1.0.0',
    });
  });

  it('returns null when the sample has no released archive', async () => {
    respondWith({releases: [{type: 'sample', packageId: 'quickstarts/quickstart-vue', assets: []}]});

    const {result} = renderHook(() => useGetSampleRelease(releasesUrl, 'quickstarts/quickstart-react'));

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    expect(result.current.data).toBeNull();
  });

  it('fails when the feed cannot be fetched', async () => {
    mockFetch.mockResolvedValue({ok: false, status: 500});

    const {result} = renderHook(() => useGetSampleRelease(releasesUrl, 'quickstarts/quickstart-react'));

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });

  it('does not fetch without a feed URL or a sample', () => {
    renderHook(() => useGetSampleRelease(undefined, 'quickstarts/quickstart-react'));
    renderHook(() => useGetSampleRelease(releasesUrl, undefined));

    expect(mockFetch).not.toHaveBeenCalled();
  });
});
