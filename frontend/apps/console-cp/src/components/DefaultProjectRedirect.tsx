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

import {PageLoadingAnimation} from '@thunderid/components';
import {useProjectSelection} from '@thunderid/configure-projects';
import type {JSX} from 'react';
import {Navigate} from 'react-router';
import RouteConfig from '../configs/RouteConfig';

/** The handle of the project the console opens in. */
const DEFAULT_PROJECT = 'default';

/**
 * Where opening the console leads: into the default project, so its home is what the administrator sees
 * first; the organization's overview when there is no default project.
 */
export default function DefaultProjectRedirect(): JSX.Element {
  const {projects, isLoading} = useProjectSelection();
  if (isLoading) return <PageLoadingAnimation />;
  const hasDefault = projects.some((project) => project.handle === DEFAULT_PROJECT);
  return <Navigate to={hasDefault ? RouteConfig.projects.home(DEFAULT_PROJECT) : RouteConfig.home.list()} replace />;
}
