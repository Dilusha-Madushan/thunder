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
import {describe, it, expect, vi} from 'vitest';
import useProjectRoutes from '../useProjectRoutes';

const mockUseRoutes = vi.fn();

vi.mock('@thunderid/contexts', () => ({
  useRoutes: () => mockUseRoutes() as unknown,
}));

describe('useProjectRoutes', () => {
  it('falls back to the default paths when the host supplies none', () => {
    mockUseRoutes.mockReturnValue({});

    const {result} = renderHook(() => useProjectRoutes());

    expect(result.current.projects.list()).toBe('/projects');
    expect(result.current.projects.create()).toBe('/projects/create');
    expect(result.current.applications.list()).toBe('/applications');
  });

  it('prefers the paths the host supplies', () => {
    mockUseRoutes.mockReturnValue({
      projects: {list: () => '/custom/projects', create: () => '/custom/projects/new'},
      applications: {list: () => '/custom/apps'},
    });

    const {result} = renderHook(() => useProjectRoutes());

    expect(result.current.projects.list()).toBe('/custom/projects');
    expect(result.current.projects.create()).toBe('/custom/projects/new');
    expect(result.current.applications.list()).toBe('/custom/apps');
  });
});
