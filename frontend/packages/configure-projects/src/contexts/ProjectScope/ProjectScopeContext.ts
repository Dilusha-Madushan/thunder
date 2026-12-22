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

import {Context, createContext} from 'react';
import type {ManagedType} from '../../models/managed-types';

/**
 * Project scope context interface that carries the project the console is working in.
 *
 * @public
 */
export interface ProjectScopeContextType {
  /**
   * ID of the selected project, or undefined when the console is not working in a project.
   */
  projectId?: string;
  /**
   * The resource types the selected project manages, or undefined when they are not known.
   */
  managedTypes?: ManagedType[];
  /**
   * Opens the way to change the resource types the selected project manages, when the user may change them.
   */
  onManageTypes?: () => void;
  /**
   * True when the console has no projects, such as a Data Plane console, so its organization lists ask for the
   * resources of every project with `includeAll`. A `ProjectScopeProvider` never sets it.
   */
  includeAll?: boolean;
}

/**
 * React context holding the selected project for the component tree beneath it.
 *
 * Defaults to `includeAll` with no project so that feature packages rendered without a `ProjectScopeProvider`
 * (the main console, unit tests) work across every project. Consume via `useProjectScope`.
 *
 * @public
 */
const ProjectScopeContext: Context<ProjectScopeContextType> = createContext<ProjectScopeContextType>({
  includeAll: true,
});

export default ProjectScopeContext;
