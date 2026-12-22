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

import useProjectScope from './useProjectScope';
import type {ManagedType} from '../../models/managed-types';

/**
 * React hook for the project a resource of the given type is listed and created in: the selected project when it
 * manages the type, or none when it does not, so the resource stays at the organization level. A project whose
 * managed types are not known is taken to manage every type.
 *
 * @param resourceType - The resource type, such as `ManagedTypes.FLOW` or `ManagedTypes.APP`
 * @returns The ID of the project to scope requests to, or undefined to work at the organization level
 *
 * @public
 */
export default function useManagedProjectId(resourceType: ManagedType): string | undefined {
  const {projectId, managedTypes} = useProjectScope();
  if (!projectId) return undefined;
  return !managedTypes || managedTypes.includes(resourceType) ? projectId : undefined;
}
