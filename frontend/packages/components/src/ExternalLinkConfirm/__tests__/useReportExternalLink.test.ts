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

import {renderHook} from '@testing-library/react';
import {describe, it, expect, vi, beforeEach} from 'vitest';
import useReportExternalLink from '../useReportExternalLink';

const {mockTrack} = vi.hoisted(() => ({
  mockTrack: vi.fn<(name: string, data?: Record<string, string>) => void>(),
}));

vi.mock('@thunderid/react', () => ({
  useThunderID: () => ({telemetry: {track: mockTrack}}),
}));

describe('useReportExternalLink', () => {
  beforeEach(() => {
    mockTrack.mockReset();
  });

  it('reports the host and the path with only a plain first segment kept', () => {
    const {result} = renderHook(() => useReportExternalLink());

    result.current('https://thunderid.dev/docs/next/guides/users?tab=1#top');
    result.current('https://gate.example.com/u-12ab/settings');

    expect(mockTrack.mock.calls).toEqual([
      ['link.open', {host: 'thunderid.dev', path: '/docs/{id}/{id}/{id}'}],
      ['link.open', {host: 'gate.example.com', path: '/{id}/{id}'}],
    ]);
  });

  it("reports nothing for the console's own origin, another scheme or an invalid URL", () => {
    const {result} = renderHook(() => useReportExternalLink());

    result.current(`${window.location.origin}/console/users`);
    result.current('mailto:admin@example.com');
    result.current('http://[');

    expect(mockTrack).not.toHaveBeenCalled();
  });
});
