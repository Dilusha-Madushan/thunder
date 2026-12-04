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
import {RoutesProvider} from '@thunderid/contexts';
import type {ReactNode} from 'react';
import {describe, expect, it} from 'vitest';
import useApplicationRoutes from '../useApplicationRoutes';

function withPaths(paths: Record<string, Record<string, () => string>>) {
  return function Wrapper({children}: {children: ReactNode}) {
    return <RoutesProvider paths={paths}>{children}</RoutesProvider>;
  };
}

describe('useApplicationRoutes', () => {
  it("uses the host's path to add a user", () => {
    const {result} = renderHook(() => useApplicationRoutes(), {
      wrapper: withPaths({users: {add: () => '/people/new'}}),
    });

    expect(result.current.users.add()).toBe('/people/new');
  });

  it('adds users at its own path when the host has no path to add one', () => {
    const {result} = renderHook(() => useApplicationRoutes(), {
      wrapper: withPaths({users: {list: () => '/people'}}),
    });

    expect(result.current.users.add()).toBe('/users/add');
  });
});
