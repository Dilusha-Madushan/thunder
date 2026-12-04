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

import {PROJECT_HANDLE_PARAM, SelectedProjectScope} from '@thunderid/configure-projects';
import {RoutesProvider} from '@thunderid/contexts';
import {useMemo, type JSX} from 'react';
import {Outlet, useParams} from 'react-router';
import {projectRouteConfig} from '../configs/RouteConfig';

/**
 * The pages of the project the route names: they work in that project, and every page they link to
 * that works in a project stays under the project's path.
 */
export default function RouteProjectScope(): JSX.Element {
  const handle = useParams()[PROJECT_HANDLE_PARAM] ?? '';
  const paths = useMemo(() => projectRouteConfig(handle), [handle]);
  return (
    <RoutesProvider paths={paths}>
      <SelectedProjectScope>
        <Outlet />
      </SelectedProjectScope>
    </RoutesProvider>
  );
}
