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
import ConnectionQueryKeys, {SUBJECT_MAPPING_TYPES_PAGE_SIZE} from '../constants/query-keys';
import type {SubjectMappingTypeLists} from '../models/subject-mapping';

interface SubjectTypeListResponse {
  totalResults: number;
  types: {id: string; handle: string; displayName: string}[];
}

export default function useSubjectMappingTypes(): UseQueryResult<SubjectMappingTypeLists> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<SubjectMappingTypeLists>({
    queryKey: [ConnectionQueryKeys.SUBJECT_MAPPING_TYPES],
    queryFn: async (): Promise<SubjectMappingTypeLists> => {
      const serverUrl = getServerUrl();
      const fetchPage = async (
        path: 'agent-types' | 'user-types',
        offset: number,
      ): Promise<SubjectTypeListResponse> => {
        const response: {data: SubjectTypeListResponse} = await http.request({
          url: `${serverUrl}/${path}?limit=${SUBJECT_MAPPING_TYPES_PAGE_SIZE}&offset=${offset}&include=display`,
          method: 'GET',
          headers: {'Content-Type': 'application/json'},
        } as unknown as Parameters<typeof http.request>[0]);

        return response.data;
      };
      const fetchAllPages = async (
        path: 'agent-types' | 'user-types',
      ): Promise<{id: string; handle: string; displayName: string}[]> => {
        const firstPage = await fetchPage(path, 0);
        const remainingOffsets = Array.from(
          {length: Math.max(0, Math.ceil(firstPage.totalResults / SUBJECT_MAPPING_TYPES_PAGE_SIZE) - 1)},
          (_, index) => (index + 1) * SUBJECT_MAPPING_TYPES_PAGE_SIZE,
        );
        const remainingPages = await Promise.all(remainingOffsets.map((offset) => fetchPage(path, offset)));

        return [firstPage, ...remainingPages].flatMap((page) => page.types);
      };
      const [userTypes, agentTypes] = await Promise.all([fetchAllPages('user-types'), fetchAllPages('agent-types')]);

      return {
        userTypes: userTypes.map((type) => ({...type, category: 'user'})),
        agentTypes: agentTypes.map((type) => ({...type, category: 'agent'})),
      };
    },
  });
}
