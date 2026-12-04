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

import {useCapabilitiesContext} from '@thunderid/contexts';
import {MANAGED_RESOURCES, type ManagedResource} from '../configs/RouteConfig';

/**
 * The catalog resource each page shows: an admin who may not view it never sees the page. The server
 * still decides every request.
 */
const CATALOG_RESOURCES: Record<ManagedResource, string> = {
  agents: 'agent',
  groups: 'group',
  roles: 'role',
  users: 'user',
};

/**
 * Reading the configured administration flows needs the server configuration, so lifecycle actions are
 * offered only to admins who may view it.
 */
const LIFECYCLE_RESOURCE = 'serverconfig';

export interface VisibleResources {
  /**
   * Whether the admin may suspend, unsuspend and unlock users and agents.
   */
  canRunLifecycle: boolean;
  /**
   * Whether the admin's permissions are still loading.
   */
  isLoading: boolean;
  /**
   * The pages this admin may see, in navigation order.
   */
  visible: ManagedResource[];
}

/**
 * Decides which pages the signed-in admin sees, from the server's capabilities endpoint.
 */
export default function useVisibleResources(): VisibleResources {
  const {can, isLoading} = useCapabilitiesContext();

  return {
    canRunLifecycle: can(LIFECYCLE_RESOURCE),
    isLoading,
    visible: MANAGED_RESOURCES.filter((resource: ManagedResource) => can(CATALOG_RESOURCES[resource])),
  };
}
