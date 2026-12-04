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
import SettingsQueryKeys from '../constants/settings-query-keys';
import type {ServerConfigLayers} from '../models/responses';

/**
 * Fetches one server-config section. The CORS, CSP and Account security tabs still use hooks of their
 * own; moving them onto this one is tracked in https://github.com/thunder-id/thunderid/issues/7025.
 *
 * @param name - The section name, such as `session`
 * @returns TanStack Query result containing the section's layers.
 *
 * @public
 */
export default function useGetServerConfigSection<T>(name: string): UseQueryResult<ServerConfigLayers<T>> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<ServerConfigLayers<T>>({
    queryKey: [SettingsQueryKeys.SERVER_CONFIG, name],
    queryFn: async (): Promise<ServerConfigLayers<T>> => {
      const serverUrl: string = getServerUrl();

      const response: {
        data: ServerConfigLayers<T>;
      } = await http.request({
        url: `${serverUrl}/server-config/${name}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
