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
import {useAdministrationOperation, useConfig, useToast} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {useTranslation} from 'react-i18next';
import RoleQueryKeys from '../constants/role-query-keys';
import type {RoleAssignment} from '../models/role';
import {removeRoleAssignmentNatively, type HttpLike} from '../utils/roleAdministrationFlow';

/**
 * One assignment per call.
 */
export interface RemoveRoleAssignmentVariables {
  roleId: string;
  assignment: RoleAssignment;
}

/**
 * Custom React hook to remove a user or group assignment from a role.
 *
 * The removal calls `POST /roles/{id}/assignments/remove`; the server revokes the tokens the assignment
 * granted before it is removed. A console that declares its own operation runs that instead.
 *
 * @returns TanStack Query mutation object for removing a role assignment
 */
export default function useRemoveRoleAssignment(): UseMutationResult<void, Error, RemoveRoleAssignmentVariables> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient: ReturnType<typeof useQueryClient> = useQueryClient();
  const {t} = useTranslation('roles');
  const {showToast} = useToast();
  const mode = useAdministrationOperation<[RemoveRoleAssignmentVariables], void>('roles', 'removeAssignment');

  return useMutation<void, Error, RemoveRoleAssignmentVariables>({
    mutationFn: async (variables: RemoveRoleAssignmentVariables): Promise<void> => {
      const client = http as unknown as HttpLike;
      const {roleId, assignment} = variables;

      if (typeof mode === 'function') {
        await mode(variables);
        return;
      }
      await removeRoleAssignmentNatively(client, getServerUrl(), roleId, assignment);
    },
    onSuccess: () => {
      showToast(t('assignments.remove.success'), 'success');
    },
    // A failure after the removal is written still changes the list, so it is refreshed either way.
    onSettled: (_data, _error, {roleId}) => {
      queryClient.invalidateQueries({queryKey: [RoleQueryKeys.ROLE_ASSIGNMENTS, roleId]}).catch(() => {
        /* noop */
      });
    },
  });
}
