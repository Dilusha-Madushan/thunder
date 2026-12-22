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
import type {ApiFilteringParams} from '@thunderid/types';
import UserQueryKeys from '../constants/user-query-keys';
import type {UserListResponse} from '../models/users';

/**
 * Custom hook to fetch a list of users. With a `projectId`, only that project's users are listed;
 * without one, the control plane leaves out the users of a project unless `includeAll` is set.
 *
 * @param params - Optional query parameters for filtering, pagination and project
 * @returns TanStack Query result object containing user list data, loading state, and error information
 */
export default function useGetUsers(
  params?: ApiFilteringParams & {projectId?: string; includeAll?: boolean},
): UseQueryResult<UserListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit, offset, filter, projectId, includeAll} = params ?? {};

  return useQuery<UserListResponse>({
    queryKey: [UserQueryKeys.USERS, {limit, offset, filter, projectId, includeAll}],
    // Keep the previous page on screen while paging, but never show one filter's, project's or listing's
    // users as another's.
    placeholderData: (previousData, previousQuery) => {
      const previous = previousQuery?.queryKey[1] as
        | {filter?: string; projectId?: string; includeAll?: boolean}
        | undefined;
      return previous?.filter === filter && previous?.projectId === projectId && previous?.includeAll === includeAll
        ? previousData
        : undefined;
    },
    queryFn: async (): Promise<UserListResponse> => {
      const serverUrl: string = getServerUrl();
      const searchParams: URLSearchParams = new URLSearchParams();

      if (limit !== undefined) {
        searchParams.append('limit', String(limit));
      }
      if (offset !== undefined) {
        searchParams.append('offset', String(offset));
      }
      if (filter) {
        searchParams.append('filter', filter);
      }
      if (projectId) {
        searchParams.append('projectId', projectId);
      }
      if (includeAll) {
        searchParams.append('includeAll', 'true');
      }
      searchParams.append('include', 'display');

      const queryString: string = searchParams.toString();

      const response: {
        data: UserListResponse;
      } = await http.request({
        url: `${serverUrl}/users${queryString ? `?${queryString}` : ''}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
