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

import {keepPreviousData, useQuery, type UseQueryResult} from '@tanstack/react-query';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import NotificationTemplateQueryKeys from '../constants/notification-template-query-keys';
import type {NotificationChannel} from '../models/notification-template';
import type {TemplateListResponse} from '../models/responses';

/**
 * Parameters for the {@link useGetNotificationTemplates} hook.
 *
 * @public
 */
export interface UseGetNotificationTemplatesParams {
  /**
   * Maximum number of records to return.
   */
  limit?: number;
  /**
   * Number of records to skip for pagination.
   */
  offset?: number;
  /**
   * List only the templates of this project. Without it, the templates outside every project are listed.
   */
  projectId?: string;
  /**
   * Without a project, also lists the templates of a project, which the control plane otherwise leaves out.
   */
  includeAll?: boolean;
}

/**
 * Fetches a paginated list of notification templates for a channel from the server.
 *
 * @param channel - The notification channel (`email` or `sms`) to list templates for
 * @param params - Optional pagination parameters and the project to list
 * @returns TanStack Query result containing the template list, loading state, and error information
 *
 * @public
 */
export default function useGetNotificationTemplates(
  channel: NotificationChannel,
  params?: UseGetNotificationTemplatesParams,
): UseQueryResult<TemplateListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 30, offset = 0, projectId, includeAll} = params ?? {};

  return useQuery<TemplateListResponse>({
    queryKey: [
      NotificationTemplateQueryKeys.TEMPLATES,
      channel,
      {limit, offset, ...(projectId ? {projectId} : {}), ...(includeAll ? {includeAll} : {})},
    ],
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<TemplateListResponse> => {
      const serverUrl: string = getServerUrl();
      const queryParams: URLSearchParams = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
      });
      if (projectId) {
        queryParams.append('projectId', projectId);
      }
      if (includeAll) {
        queryParams.append('includeAll', 'true');
      }

      const response: {
        data: TemplateListResponse;
      } = await http.request({
        url: `${serverUrl}/notification-templates/${channel}/templates?${queryParams.toString()}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
