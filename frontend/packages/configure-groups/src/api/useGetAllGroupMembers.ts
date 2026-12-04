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
import type {Member, MemberListResponse} from '../models/group';

const pageSize = 100;

export default function useGetAllGroupMembers(groupId: string | undefined): UseQueryResult<MemberListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<MemberListResponse>({
    queryKey: [GroupQueryKeys.GROUP_MEMBERS, groupId, 'all'],
    queryFn: async (): Promise<MemberListResponse> => {
      const serverUrl: string = getServerUrl();
      const members: Member[] = [];
      let totalResults = 0;
      let offset = 0;

      do {
        const queryParams: URLSearchParams = new URLSearchParams({
          limit: pageSize.toString(),
          offset: offset.toString(),
          include: 'display',
        });
        const response: {data: MemberListResponse} = await http.request({
          url: `${serverUrl}/groups/${groupId}/members?${queryParams.toString()}`,
          method: 'GET',
        } as unknown as Parameters<typeof http.request>[0]);
        const page = response.data;

        members.push(...page.members);
        totalResults = page.totalResults;
        offset += page.count;

        if (page.count === 0) break;
      } while (offset < totalResults);

      return {
        totalResults,
        startIndex: 1,
        count: members.length,
        members,
        links: [],
      };
    },
    enabled: Boolean(groupId),
  });
}
