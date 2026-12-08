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
import {isForbidden} from '@thunderid/utils';
import SessionQueryKeys from '../constants/session-query-keys';
import type {SessionFilter, SessionListResponse} from '../models/session';

/**
 * Custom hook to fetch one page of the live sessions of a user, of an agent or of an application.
 *
 * @param filter - The user, agent or application whose sessions to list
 * @param limit - Page size
 * @param offset - Number of sessions to skip
 * @returns TanStack Query result object containing the page of sessions
 */
export default function useGetSessions(
  filter: SessionFilter,
  limit: number,
  offset: number,
): UseQueryResult<SessionListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const params = new URLSearchParams({...filter, limit: String(limit), offset: String(offset)});

  return useQuery<SessionListResponse>({
    queryKey: [SessionQueryKeys.SESSIONS, filter, {limit, offset}],
    queryFn: async (): Promise<SessionListResponse> => {
      const response: {
        data: SessionListResponse;
      } = await http.request({
        url: `${getServerUrl()}/sessions?${params.toString()}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    placeholderData: keepPreviousData,
    // Use moves a session's idle deadline and last activity, so the list is re-read to keep them current. A 403
    // won't change on a retry, so it stops there.
    refetchInterval: (query) => (isForbidden(query.state.error) ? false : 30 * 1000),
  });
}
