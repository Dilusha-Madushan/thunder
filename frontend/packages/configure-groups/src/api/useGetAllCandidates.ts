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

interface CandidatePage<T> {
  totalResults: number;
  count: number;
  [key: string]: T[] | number;
}

interface UseGetAllCandidatesOptions {
  path: string;
  itemsKey: string;
  enabled: boolean;
  /** Filter expression, for example `ouId eq "<id>"`. */
  filter?: string;
}

export default function useGetAllCandidates<T>({
  path,
  itemsKey,
  enabled,
  filter = undefined,
}: UseGetAllCandidatesOptions): UseQueryResult<T[]> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<T[]>({
    queryKey: ['group-add-member-candidates', path, filter],
    queryFn: async (): Promise<T[]> => {
      const serverUrl: string = getServerUrl();
      const candidates: T[] = [];
      const limit = 100;
      let totalResults = 0;
      let offset = 0;

      do {
        const queryParams: URLSearchParams = new URLSearchParams({
          limit: limit.toString(),
          offset: offset.toString(),
          include: 'display',
          // A member can come from any project, so the picker asks for the resources of a project as well.
          includeAll: 'true',
        });
        if (filter) {
          queryParams.append('filter', filter);
        }
        const response: {data: CandidatePage<T>} = await http.request({
          url: `${serverUrl}${path}?${queryParams.toString()}`,
          method: 'GET',
        } as unknown as Parameters<typeof http.request>[0]);
        const page = response.data;
        const pageCandidates = page[itemsKey];

        if (!Array.isArray(pageCandidates)) {
          throw new Error(`Invalid candidate response for ${itemsKey}`);
        }

        candidates.push(...pageCandidates);
        totalResults = page.totalResults;
        offset += page.count;

        if (page.count === 0) break;
      } while (offset < totalResults);

      return candidates;
    },
    enabled,
  });
}
