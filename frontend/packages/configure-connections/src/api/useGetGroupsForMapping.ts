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
import ConnectionQueryKeys from '../constants/query-keys';

export interface MappingTargetGroup {
  id: string;
  name: string;
}

export interface GroupsForMappingResponse {
  groups: MappingTargetGroup[];
  totalResults: number;
}

export interface UseGetGroupsForMappingParams {
  limit?: number;
  offset?: number;
  /** The organization unit of the connection; only groups it can grant are listed. */
  ouId?: string;
}

/**
 * Fetches a paginated list of groups for the Authorization Mapping picker: the groups the
 * connection's organization unit owns, since groups are never shared. Nothing is fetched until
 * `ouId` is known, so groups from other organization units are never offered. Depends only on the
 * groups REST endpoint, not on @thunderid/configure-groups, since that package depends (through
 * configure-applications) back on this package, and importing it here would create a cycle.
 */
export default function useGetGroupsForMapping(
  params?: UseGetGroupsForMappingParams,
): UseQueryResult<GroupsForMappingResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 30, offset = 0, ouId} = params ?? {};

  return useQuery<GroupsForMappingResponse>({
    queryKey: [ConnectionQueryKeys.MAPPING_GROUPS, {limit, offset, ouId}],
    placeholderData: keepPreviousData,
    enabled: Boolean(ouId),
    queryFn: async (): Promise<GroupsForMappingResponse> => {
      const serverUrl: string = getServerUrl();
      const queryParams: URLSearchParams = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
        include: 'display',
        filter: `ouId eq "${ouId}"`,
      });

      const response: {data: GroupsForMappingResponse} = await http.request({
        url: `${serverUrl}/groups?${queryParams.toString()}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
