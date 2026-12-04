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

import type {HttpLike} from '@thunderid/utils';
import type {UpdateRoleRequest} from '../models/requests';
import type {Role, RoleAssignment} from '../models/role';

export type {HttpLike};

/**
 * Deletes a role through the native endpoint.
 */
export async function deleteRoleNatively(http: HttpLike, serverUrl: string, roleId: string): Promise<void> {
  await http.request({
    url: `${serverUrl}/roles/${roleId}`,
    method: 'DELETE',
  });
}

/**
 * Unassigns a role from one assignee through the native endpoint.
 */
export async function removeRoleAssignmentNatively(
  http: HttpLike,
  serverUrl: string,
  roleId: string,
  assignment: RoleAssignment,
): Promise<void> {
  await http.request({
    url: `${serverUrl}/roles/${roleId}/assignments/remove`,
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {assignments: [assignment]},
  });
}

/**
 * Updates a role through the native endpoint.
 */
export async function updateRoleNatively(
  http: HttpLike,
  serverUrl: string,
  roleId: string,
  data: UpdateRoleRequest,
): Promise<Role> {
  const response = await http.request({
    url: `${serverUrl}/roles/${roleId}`,
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    data,
  });

  return response.data as Role;
}
