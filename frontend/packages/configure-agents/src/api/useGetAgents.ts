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
import {useProjectScope} from '@thunderid/configure-projects';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import AgentQueryKeys from '../constants/agent-query-keys';
import type {AgentListResponse} from '../models/agent';

export interface UseGetAgentsParams {
  limit?: number;
  offset?: number;
  /** Lists only the agents of this kind, such as `personal-assistant`. */
  kind?: string;
  /** Without a selected project, also lists the agents of every project. */
  includeAll?: boolean;
}

/**
 * The agents, a page at a time. Inside a `ProjectScopeProvider` with a selected project, only that
 * project's agents are listed, and a kind narrows the list to the agents of that kind.
 */
export default function useGetAgents(params?: UseGetAgentsParams): UseQueryResult<AgentListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 30, offset = 0, kind, includeAll} = params ?? {};
  const {projectId} = useProjectScope();

  return useQuery<AgentListResponse>({
    queryKey: [AgentQueryKeys.AGENTS, {limit, offset, projectId, kind, includeAll}],
    queryFn: async (): Promise<AgentListResponse> => {
      const serverUrl = getServerUrl();
      const queryParams = new URLSearchParams({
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
      if (kind) {
        queryParams.append('filter', `kind eq "${kind}"`);
      }

      const response: {data: AgentListResponse} = await http.request({
        url: `${serverUrl}/agents?${queryParams.toString()}`,
        method: 'GET',
        headers: {'Content-Type': 'application/json'},
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
