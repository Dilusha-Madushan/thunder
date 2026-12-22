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

// APIs
export {default as useCreateProject} from './api/useCreateProject';
export {default as useDeleteProject} from './api/useDeleteProject';
export {default as useGetProjects} from './api/useGetProjects';
export {default as useUpdateProject} from './api/useUpdateProject';
export type {UpdateProjectVariables} from './api/useUpdateProject';

// Components
export {default as ManagedTypesDialog} from './components/ManagedTypesDialog';
export type {ManagedTypesDialogProps} from './components/ManagedTypesDialog';
export {default as ManagedTypesPicker} from './components/ManagedTypesPicker';
export type {ManagedTypesPickerProps} from './components/ManagedTypesPicker';
export {default as ProjectCard} from './components/ProjectCard';
export type {ProjectCardProps} from './components/ProjectCard';
export {default as ProjectDeleteDialog} from './components/ProjectDeleteDialog';
export type {ProjectDeleteDialogProps} from './components/ProjectDeleteDialog';
export {default as SelectedProjectScope} from './components/SelectedProjectScope';

// Contexts
export type {ProjectScopeContextType} from './contexts/ProjectScope/ProjectScopeContext';
export {default as ProjectScopeContext} from './contexts/ProjectScope/ProjectScopeContext';
export {
  default as ProjectScopeProvider,
  type ProjectScopeProviderProps,
} from './contexts/ProjectScope/ProjectScopeProvider';
export {default as useManagedProjectId} from './contexts/ProjectScope/useManagedProjectId';
export {default as useProjectScope} from './contexts/ProjectScope/useProjectScope';

// Constants
export {default as ProjectQueryKeys} from './constants/project-query-keys';

// Hooks
export type {ProjectSelection} from './hooks/useProjectSelection';
export {PROJECT_HANDLE_PARAM, default as useProjectSelection} from './hooks/useProjectSelection';

// Models
export * from './models/managed-types';
export * from './models/project';
export * from './models/requests';

// Pages
export {default as ProjectCreatePage} from './pages/ProjectCreatePage';
export {default as ProjectsListPage} from './pages/ProjectsListPage';

// Routes
export type {ProjectRoutePaths} from './hooks/useProjectRoutes';
export {defaultProjectRoutePaths, default as useProjectRoutes} from './hooks/useProjectRoutes';

// Utils
export {default as getProjectErrorMessage} from './utils/getProjectErrorMessage';
