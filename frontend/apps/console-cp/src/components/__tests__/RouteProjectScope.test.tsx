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

import {render, screen} from '@testing-library/react';
import {useRoutes} from '@thunderid/contexts';
import type {ReactNode} from 'react';
import {MemoryRouter, Route, Routes} from 'react-router';
import {describe, expect, it, vi} from 'vitest';
import type {RouteConfig} from '../../configs/RouteConfig';
import RouteProjectScope from '../RouteProjectScope';

vi.mock('@thunderid/configure-projects', () => ({
  PROJECT_HANDLE_PARAM: 'projectHandle',
  SelectedProjectScope: ({children}: {children: ReactNode}) => <div data-testid="scope">{children}</div>,
}));

function Links(): ReactNode {
  const routes = useRoutes<RouteConfig>();
  return (
    <>
      <span data-testid="applications">{routes.applications.list()}</span>
      <span data-testid="connections">{routes.connections.list()}</span>
    </>
  );
}

describe('RouteProjectScope', () => {
  it("scopes the pages to the project the route names, and keeps the project's pages under its path", () => {
    render(
      <MemoryRouter initialEntries={['/project/shop/applications']}>
        <Routes>
          <Route path="/project/:projectHandle" element={<RouteProjectScope />}>
            <Route path="applications" element={<Links />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('scope')).toBeInTheDocument();
    expect(screen.getByTestId('applications')).toHaveTextContent('/project/shop/applications');
    expect(screen.getByTestId('connections')).toHaveTextContent('/connections');
  });
});
