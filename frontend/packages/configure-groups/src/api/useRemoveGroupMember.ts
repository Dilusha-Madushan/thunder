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
import GroupQueryKeys from '../constants/group-query-keys';
import type {Member} from '../models/group';
import {removeGroupMemberNatively, type HttpLike} from '../utils/groupAdministrationFlow';

/**
 * Variables for the remove group member mutation.
 */
export interface RemoveGroupMemberVariables {
  groupId: string;
  member: Member;
}

/**
 * Custom React hook to remove a member from an existing group.
 *
 * The removal calls `POST /groups/{id}/members/remove`; the server revokes what the member got from the
 * group before the member is removed. A console that declares its own operation runs that instead.
 *
 * @returns TanStack Query mutation object for removing a group member
 */
export default function useRemoveGroupMember(): UseMutationResult<void, Error, RemoveGroupMemberVariables> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient: ReturnType<typeof useQueryClient> = useQueryClient();
  const {t} = useTranslation('groups');
  const {showToast} = useToast();
  const mode = useAdministrationOperation<[RemoveGroupMemberVariables], void>('groups', 'removeMember');

  return useMutation<void, Error, RemoveGroupMemberVariables>({
    mutationFn: async (variables: RemoveGroupMemberVariables): Promise<void> => {
      const client = http as unknown as HttpLike;
      const {groupId, member} = variables;

      if (typeof mode === 'function') {
        await mode(variables);
        return;
      }
      await removeGroupMemberNatively(client, getServerUrl(), groupId, member);
    },
    // The member list is refreshed after a failure too, since a removal can fail after the member is gone.
    onSettled: (_data, _error, {groupId}) => {
      queryClient.invalidateQueries({queryKey: [GroupQueryKeys.GROUP_MEMBERS, groupId]}).catch(() => {
        // Ignore invalidation errors
      });
    },
    onSuccess: (_data, {groupId}) => {
      queryClient.invalidateQueries({queryKey: [GroupQueryKeys.GROUP, groupId]}).catch(() => {
        // Ignore invalidation errors
      });
      queryClient.invalidateQueries({queryKey: [GroupQueryKeys.GROUPS]}).catch(() => {
        // Ignore invalidation errors
      });
      showToast(t('removeMember.success'), 'success');
    },
  });
}
