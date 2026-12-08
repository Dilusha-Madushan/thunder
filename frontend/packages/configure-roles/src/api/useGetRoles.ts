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
import RoleQueryKeys from '../constants/role-query-keys';
import type {RoleListParams} from '../models/requests';
import type {RoleListResponse} from '../models/role';

/**
 * Custom React hook to fetch a paginated list of roles. With a `projectId`, only that project's roles are
 * listed; without one, the control plane leaves out the roles of a project unless `includeAll` is set.
 *
 * @param params - Optional pagination parameters and project
 * @returns TanStack Query result object containing roles list data
 */
export default function useGetRoles(params?: RoleListParams): UseQueryResult<RoleListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 30, offset = 0, projectId, includeAll} = params ?? {};

  return useQuery<RoleListResponse>({
    queryKey: [RoleQueryKeys.ROLES, {limit, offset, projectId, includeAll}],
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<RoleListResponse> => {
      const serverUrl: string = getServerUrl();
      const queryParams: URLSearchParams = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
        include: 'display',
      });
      if (projectId) {
        queryParams.append('projectId', projectId);
      }
      if (includeAll) {
        queryParams.append('includeAll', 'true');
      }

      const response: {data: RoleListResponse} = await http.request({
        url: `${serverUrl}/roles?${queryParams.toString()}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
