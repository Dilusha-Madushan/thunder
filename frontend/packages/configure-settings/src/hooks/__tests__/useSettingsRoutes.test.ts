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
import useSettingsRoutes, {defaultSettingsRoutePaths} from '../useSettingsRoutes';

const mockUseRoutes = vi.fn();

vi.mock('@thunderid/contexts', () => ({
  useRoutes: () => mockUseRoutes() as unknown,
}));

describe('useSettingsRoutes', () => {
  it('falls back to the default flow paths when the host supplies none', () => {
    mockUseRoutes.mockReturnValue({});

    const {result} = renderHook(() => useSettingsRoutes());

    expect(result.current.flows.list()).toBe('/flows');
    expect(result.current.flows.detail('flow-1')).toBe('/flows/flow-1');
    expect(defaultSettingsRoutePaths.flows.detail('flow-1')).toBe('/flows/flow-1');
  });

  it('prefers the host supplied flow paths', () => {
    mockUseRoutes.mockReturnValue({
      flows: {list: () => '/custom/flows', detail: (flowId: string) => `/custom/flows/${flowId}`},
    });

    const {result} = renderHook(() => useSettingsRoutes());

    expect(result.current.flows.list()).toBe('/custom/flows');
    expect(result.current.flows.detail('flow-2')).toBe('/custom/flows/flow-2');
  });
});
