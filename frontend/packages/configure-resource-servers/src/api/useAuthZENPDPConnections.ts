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
import {AUTHZEN_PDP_CONNECTIONS_PAGE_SIZE} from '../constants/authzen-pdp-constants';
import ResourceServerQueryKeys from '../constants/resource-server-query-keys';
import type {AuthZENPDPConnectionListResponse, AuthZENPDPConnectionSummary} from '../models/resource-server';

export default function useAuthZENPDPConnections(): UseQueryResult<AuthZENPDPConnectionSummary[]> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<AuthZENPDPConnectionSummary[]>({
    queryKey: [ResourceServerQueryKeys.AUTHZEN_PDP_CONNECTIONS],
    queryFn: async (): Promise<AuthZENPDPConnectionSummary[]> => {
      const serverUrl = getServerUrl();
      const fetchPage = async (offset: number): Promise<AuthZENPDPConnectionListResponse> => {
        const response: {data: AuthZENPDPConnectionListResponse} = await http.request({
          url: `${serverUrl}/connections?category=authorization-pdp&limit=${AUTHZEN_PDP_CONNECTIONS_PAGE_SIZE}&offset=${offset}`,
          method: 'GET',
        } as unknown as Parameters<typeof http.request>[0]);

        return response.data;
      };

      const firstPage = await fetchPage(0);
      const remainingOffsets = Array.from(
        {
          length: Math.max(0, Math.ceil(firstPage.totalResults / AUTHZEN_PDP_CONNECTIONS_PAGE_SIZE) - 1),
        },
        (_, index) => (index + 1) * AUTHZEN_PDP_CONNECTIONS_PAGE_SIZE,
      );
      const remainingPages = await Promise.all(remainingOffsets.map((offset) => fetchPage(offset)));

      return [firstPage, ...remainingPages].flatMap((page) => page.connections);
    },
  });
}
