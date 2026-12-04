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
import GatewayQueryKeys from '../constants/gateway-query-keys';
import type {Gateway} from '../models/gateway';

export default function useGetGateway(id: string): UseQueryResult<Gateway> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<Gateway>({
    queryKey: [GatewayQueryKeys.GATEWAY, id],
    queryFn: async (): Promise<Gateway> => {
      const response: {data: Gateway} = await http.request({
        url: `${getServerUrl()}/gateways/${encodeURIComponent(id)}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    enabled: Boolean(id),
  });
}
