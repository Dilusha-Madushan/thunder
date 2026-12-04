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
import ConnectionQueryKeys from '../constants/query-keys';
import type {NotificationConfigResponse, NotificationConfigValue} from '../models/connection';

// Updates the writable layer of the notification server-config section.
export default function useSetDefaultEmailSender(): UseMutationResult<
  NotificationConfigResponse,
  Error,
  NotificationConfigValue
> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();

  return useMutation<NotificationConfigResponse, Error, NotificationConfigValue>({
    mutationFn: async (data): Promise<NotificationConfigResponse> => {
      const serverUrl = getServerUrl();

      const response: {data: NotificationConfigResponse} = await http.request({
        url: `${serverUrl}/server-config/${ConnectionQueryKeys.NOTIFICATION_CONFIG}`,
        method: 'PUT',
        data,
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    onSuccess: (data) => {
      // PUT returns the recomputed layers, so keep the read model in sync without a refetch.
      queryClient.setQueryData([ConnectionQueryKeys.SERVER_CONFIG, ConnectionQueryKeys.NOTIFICATION_CONFIG], data);
    },
  });
}
