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
import UserQueryKeys from '../constants/user-query-keys';
import type {OwnedAgentListResponse} from '../models/users';

/**
 * The most agents the list returns in one page.
 */
const MAX_OWNED_AGENTS = 100;

/**
 * Custom hook to fetch the agents that name a user as their owner.
 *
 * @param userId - The unique identifier of the user
 * @returns TanStack Query result with the user's agents
 */
export default function useGetUserOwnedAgents(userId: string): UseQueryResult<OwnedAgentListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<OwnedAgentListResponse>({
    queryKey: [UserQueryKeys.USER_OWNED_AGENTS, userId],
    queryFn: async (): Promise<OwnedAgentListResponse> => {
      const serverUrl: string = getServerUrl();
      const queryParams = new URLSearchParams({
        filter: `owner eq "${userId}"`,
        limit: String(MAX_OWNED_AGENTS),
        include: 'display',
      });

      const response: {data: OwnedAgentListResponse} = await http.request({
        url: `${serverUrl}/agents?${queryParams.toString()}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    enabled: Boolean(userId),
  });
}
