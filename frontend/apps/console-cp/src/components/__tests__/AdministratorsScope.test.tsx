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
import {ProjectScopeProvider, RoutesProvider, useProjectScope, useRoutes} from '@thunderid/contexts';
import type {ReactNode} from 'react';
import {describe, expect, it} from 'vitest';
import RouteConfig, {type RouteConfig as RouteConfigPaths} from '../../configs/RouteConfig';
import AdministratorsScope from '../AdministratorsScope';

function Probe(): ReactNode {
  const routes = useRoutes<RouteConfigPaths>();
  const {projectId} = useProjectScope();
  return (
    <>
      <span data-testid="project">{projectId ?? 'none'}</span>
      <span data-testid="users">{routes.users.list()}</span>
      <span data-testid="add">{routes.users.add()}</span>
      <span data-testid="applications">{routes.applications.list()}</span>
    </>
  );
}

describe('AdministratorsScope', () => {
  it("leaves the open project out of scope and sends the users' links to the administrators' routes", () => {
    render(
      <RoutesProvider paths={RouteConfig}>
        <ProjectScopeProvider project={{id: 'project-1'}}>
          <AdministratorsScope>
            <Probe />
          </AdministratorsScope>
        </ProjectScopeProvider>
      </RoutesProvider>,
    );

    expect(screen.getByTestId('project')).toHaveTextContent('none');
    expect(screen.getByTestId('users')).toHaveTextContent('/administrators');
    expect(screen.getByTestId('add')).toHaveTextContent('/administrators/add');
    expect(screen.getByTestId('applications')).toHaveTextContent('/applications');
  });
});
