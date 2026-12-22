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

import {PageLoadingAnimation, QueryErrorNotice} from '@thunderid/components';
import {useCapabilitiesContext} from '@thunderid/contexts';
import {Button} from '@wso2/oxygen-ui';
import {useState, type JSX, type PropsWithChildren} from 'react';
import {useTranslation} from 'react-i18next';
import {Navigate, useNavigate} from 'react-router';
import ManagedTypesDialog from './ManagedTypesDialog';
import ProjectScopeProvider from '../contexts/ProjectScope/ProjectScopeProvider';
import useProjectRoutes from '../hooks/useProjectRoutes';
import useProjectSelection from '../hooks/useProjectSelection';

/**
 * Scopes the pages beneath it to the project the route names, so feature packages list and create
 * their resources in that project. A page the route puts in no project works across every project.
 *
 * The pages wait for the project list: until it loads, the project behind the handle is not known,
 * and rendering them unscoped would briefly list or create resources across every project. A handle
 * no project has leads to the projects page.
 *
 * Where the user may change the resource types the project manages, the pages beneath can open the dialog that does.
 */
export default function SelectedProjectScope({children}: PropsWithChildren): JSX.Element {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const routes = useProjectRoutes();
  const {selectedHandle, selectedProject, isLoading, error, refetch} = useProjectSelection();
  const {can, projectsRequired} = useCapabilitiesContext();
  // The project the dialog was opened for.
  const [managingTypesOf, setManagingTypesOf] = useState<string | null>(null);

  if (!selectedHandle) {
    return <ProjectScopeProvider project={undefined}>{children}</ProjectScopeProvider>;
  }

  if (isLoading) {
    return <PageLoadingAnimation />;
  }

  if (error) {
    return (
      <QueryErrorNotice
        error={error}
        t={t}
        variant="inline"
        onRetry={refetch}
        action={
          <Button variant="text" onClick={() => void navigate(routes.projects.list())}>
            {t('projects:switcher.clear', 'Clear project selection')}
          </Button>
        }
      />
    );
  }

  if (!selectedProject) {
    return <Navigate to={routes.projects.list()} replace />;
  }

  // Leaving the project the dialog was opened for closes it for good, so coming back does not reopen it.
  if (managingTypesOf !== null && managingTypesOf !== selectedProject.id) {
    setManagingTypesOf(null);
  }

  const canManageTypes = can('project', 'update') && !projectsRequired;

  return (
    <ProjectScopeProvider
      project={selectedProject}
      onManageTypes={canManageTypes ? () => setManagingTypesOf(selectedProject.id) : undefined}
    >
      {children}
      {canManageTypes && managingTypesOf === selectedProject.id && (
        <ManagedTypesDialog project={selectedProject} onClose={() => setManagingTypesOf(null)} />
      )}
    </ProjectScopeProvider>
  );
}
