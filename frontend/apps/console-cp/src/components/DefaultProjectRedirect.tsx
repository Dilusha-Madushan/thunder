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

import {CapabilitiesErrorNotice, PageLoadingAnimation, QueryErrorNotice} from '@thunderid/components';
import {DEFAULT_PROJECT_HANDLE, isDefaultProject, useProjectSelection} from '@thunderid/configure-projects';
import {useCapabilitiesContext} from '@thunderid/contexts';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {Navigate} from 'react-router';
import RouteConfig from '../configs/RouteConfig';

/**
 * Where opening the console leads: the organization's overview, or the default project's home when the
 * deployment requires projects and has one. Where the capabilities or the projects cannot be read, it says so,
 * so a deployment that requires projects does not land on the organization's overview instead.
 */
export default function DefaultProjectRedirect(): JSX.Element {
  const {t} = useTranslation();
  const {projectsRequired, isLoading: capabilitiesLoading, error: capabilitiesError} = useCapabilitiesContext();
  const {projects, isLoading: projectsLoading, error, refetch} = useProjectSelection();
  if (capabilitiesLoading || (projectsRequired && projectsLoading)) return <PageLoadingAnimation />;
  if (capabilitiesError) return <CapabilitiesErrorNotice />;
  if (projectsRequired && error) {
    return (
      <QueryErrorNotice
        variant="inline"
        error={error}
        t={t}
        fallbackKey="projects:switcher.loadError"
        fallbackDefaultValue="Could not load the projects."
        onRetry={refetch}
      />
    );
  }
  const toDefault = projectsRequired && projects.some(isDefaultProject);
  return (
    <Navigate to={toDefault ? RouteConfig.projects.home(DEFAULT_PROJECT_HANDLE) : RouteConfig.home.list()} replace />
  );
}
