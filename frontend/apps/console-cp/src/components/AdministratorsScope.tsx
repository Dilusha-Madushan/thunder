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

import {ProjectScopeProvider, RoutesProvider, useRoutes} from '@thunderid/contexts';
import {useMemo, type JSX, type PropsWithChildren} from 'react';
import type {RouteConfig} from '../configs/RouteConfig';

/**
 * Scopes the administrators' pages to the organization: no project is in scope, so they list, show and add the
 * Control Plane's own users. Their user links go to the administrators' routes, which are outside any project.
 */
export default function AdministratorsScope({children}: PropsWithChildren): JSX.Element {
  const routes = useRoutes<RouteConfig>();
  const paths = useMemo(() => ({...routes, users: routes.administrators}), [routes]);
  return (
    <ProjectScopeProvider>
      <RoutesProvider paths={paths}>{children}</RoutesProvider>
    </ProjectScopeProvider>
  );
}
