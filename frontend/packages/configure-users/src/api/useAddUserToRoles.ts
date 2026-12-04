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

import {useMutation, useQueryClient, type UseMutationResult} from '@tanstack/react-query';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import UserQueryKeys from '../constants/user-query-keys';

/** Variables for giving one user roles. */
export interface AddUserToRolesVariables {
  userId: string;
  roleIds: string[];
}

/** A role the user could not be given, with its name when it could be read. */
export interface FailedRole {
  id: string;
  name: string;
}

/** Error raised when the user could not be given one or more of the roles. */
export class AddUserToRolesError extends Error {
  readonly failedRoles: FailedRole[];

  constructor(failedRoles: FailedRole[]) {
    super(`Could not give the user the roles ${failedRoles.map((role) => role.name).join(', ')}`);
    this.name = 'AddUserToRolesError';
    this.failedRoles = failedRoles;
  }
}

/**
 * Custom hook to give a user roles, one assignment request per role. Every role is attempted; should any
 * fail, the mutation fails with an {@link AddUserToRolesError} naming those roles.
 *
 * It posts to `/roles/{id}/assignments/add` itself: `configure-roles` depends on this package, so its
 * `useAddRoleAssignments` cannot be used here.
 *
 * @returns TanStack Query mutation object for giving the user the roles
 */
export default function useAddUserToRoles(): UseMutationResult<void, AddUserToRolesError, AddUserToRolesVariables> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();

  return useMutation<void, AddUserToRolesError, AddUserToRolesVariables>({
    mutationFn: async ({userId, roleIds}: AddUserToRolesVariables): Promise<void> => {
      const serverUrl: string = getServerUrl();
      const failedRoleIds: string[] = [];
      for (const roleId of roleIds) {
        try {
          await http.request({
            url: `${serverUrl}/roles/${encodeURIComponent(roleId)}/assignments/add`,
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            data: {assignments: [{id: userId, type: 'user'}]},
          } as unknown as Parameters<typeof http.request>[0]);
        } catch {
          failedRoleIds.push(roleId);
        }
      }
      if (failedRoleIds.length === 0) {
        return;
      }

      // The roles are named where they can be read, and by ID otherwise.
      const failedRoles: FailedRole[] = await Promise.all(
        failedRoleIds.map(async (roleId): Promise<FailedRole> => {
          try {
            const response = (await http.request({
              url: `${serverUrl}/roles/${encodeURIComponent(roleId)}`,
              method: 'GET',
            } as unknown as Parameters<typeof http.request>[0])) as {data?: {name?: string}};
            return {id: roleId, name: response.data?.name ?? roleId};
          } catch {
            return {id: roleId, name: roleId};
          }
        }),
      );
      throw new AddUserToRolesError(failedRoles);
    },
    onSettled: (_data, _error, {userId}) => {
      queryClient.invalidateQueries({queryKey: [UserQueryKeys.USER_ROLES, userId]}).catch(() => null);
    },
  });
}
