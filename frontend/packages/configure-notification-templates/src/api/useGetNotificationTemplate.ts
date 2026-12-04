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

import {useQuery, type UseQueryResult} from '@tanstack/react-query';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import NotificationTemplateQueryKeys from '../constants/notification-template-query-keys';
import type {NotificationChannel, NotificationTemplate} from '../models/notification-template';

/**
 * Fetches a single notification template by id from the server.
 *
 * The query is automatically disabled when no id is provided.
 *
 * @param channel - The notification channel (`email` or `sms`) the template belongs to
 * @param id - The unique identifier of the template to fetch
 * @returns TanStack Query result containing the template, loading state, and error information
 *
 * @public
 */
export default function useGetNotificationTemplate(
  channel: NotificationChannel,
  id: string,
): UseQueryResult<NotificationTemplate> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<NotificationTemplate>({
    queryKey: [NotificationTemplateQueryKeys.TEMPLATE, channel, id],
    queryFn: async (): Promise<NotificationTemplate> => {
      const serverUrl: string = getServerUrl();

      const response: {
        data: NotificationTemplate;
      } = await http.request({
        url: `${serverUrl}/notification-templates/${channel}/templates/${id}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    enabled: Boolean(id),
  });
}
