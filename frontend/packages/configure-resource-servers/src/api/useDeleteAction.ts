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
import {useAdministrationOperation, useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import ResourceServerQueryKeys from '../constants/resource-server-query-keys';

/**
 * Custom React hook to delete an action of a resource server or one of its resources.
 *
 * The deletion calls the action's `DELETE` endpoint; the server revokes every token carrying the
 * action's scope before the action is removed. A console that declares its own operation runs that
 * instead.
 *
 * @returns TanStack Query mutation object for deleting actions
 */
export default function useDeleteAction(
  resourceServerId: string,
  resourceId?: string,
): UseMutationResult<void, Error, string> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();
  const mode = useAdministrationOperation<[string, string, string | undefined], void>(
    'resourceServers',
    'deleteAction',
  );

  return useMutation<void, Error, string>({
    mutationFn: async (actionId: string): Promise<void> => {
      if (typeof mode === 'function') {
        await mode(resourceServerId, actionId, resourceId);
        return;
      }
      const serverUrl = getServerUrl();
      const url = resourceId
        ? `${serverUrl}/resource-servers/${resourceServerId}/resources/${resourceId}/actions/${actionId}`
        : `${serverUrl}/resource-servers/${resourceServerId}/actions/${actionId}`;

      await http.request({
        url,
        method: 'DELETE',
      } as unknown as Parameters<typeof http.request>[0]);
    },
    onSuccess: () => {
      if (resourceId) {
        void queryClient.invalidateQueries({
          queryKey: [ResourceServerQueryKeys.RESOURCE_ACTIONS, resourceServerId, resourceId],
        });
      } else {
        void queryClient.invalidateQueries({
          queryKey: [ResourceServerQueryKeys.SERVER_ACTIONS, resourceServerId],
        });
      }
    },
  });
}
