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

import type {ManagedType} from './managed-types';

/**
 * A project, as the project API lists it.
 *
 * @public
 */
export interface Project {
  id: string;
  handle: string;
  displayName: string;
  description?: string;
  /** The resource types the project manages. Every other type stays at the organization level. */
  managedTypes: ManagedType[];
  createdAt: string;
}

/**
 * A page of projects, oldest first.
 *
 * @public
 */
export interface ProjectListResponse {
  totalResults: number;
  startIndex: number;
  count: number;
  projects: Project[];
}

/**
 * The handle of the default project, such as the one a hosting platform creates when it sets up a deployment.
 * The console does not change the resource types it manages.
 *
 * @public
 */
export const DEFAULT_PROJECT_HANDLE = 'default';

/**
 * Whether the project is the default project.
 *
 * @public
 */
export function isDefaultProject(project: Pick<Project, 'handle'>): boolean {
  return project.handle === DEFAULT_PROJECT_HANDLE;
}
