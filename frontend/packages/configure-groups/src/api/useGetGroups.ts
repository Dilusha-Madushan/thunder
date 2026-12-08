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
import GroupQueryKeys from '../constants/group-query-keys';
import type {GroupListResponse} from '../models/group';
import type {GroupListParams} from '../models/requests';

/**
 * Custom React hook to fetch a paginated list of groups. With a `projectId`, only that project's groups are
 * listed; without one, the control plane leaves out the groups of a project unless `includeAll` is set.
 *
 * @param params - Optional pagination parameters and project
 * @returns TanStack Query result object containing groups list data
 */
export default function useGetGroups(params?: GroupListParams): UseQueryResult<GroupListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 30, offset = 0, filter, projectId, includeAll} = params ?? {};

  return useQuery<GroupListResponse>({
    queryKey: [GroupQueryKeys.GROUPS, {limit, offset, filter, projectId, includeAll}],
    // Keep the previous page on screen while paging, but never show one filter's, project's or listing's
    // groups as another's.
    placeholderData: (previousData, previousQuery) => {
      const previous = previousQuery?.queryKey[1] as
        | {filter?: string; projectId?: string; includeAll?: boolean}
        | undefined;
      return previous?.filter === filter && previous?.projectId === projectId && previous?.includeAll === includeAll
        ? previousData
        : undefined;
    },
    queryFn: async (): Promise<GroupListResponse> => {
      const serverUrl: string = getServerUrl();
      const queryParams: URLSearchParams = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
        include: 'display',
      });
      if (filter) {
        queryParams.append('filter', filter);
      }
      if (projectId) {
        queryParams.append('projectId', projectId);
      }
      if (includeAll) {
        queryParams.append('includeAll', 'true');
      }

      const response: {
        data: GroupListResponse;
      } = await http.request({
        url: `${serverUrl}/groups?${queryParams.toString()}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
