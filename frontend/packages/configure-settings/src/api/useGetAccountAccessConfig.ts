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
import type {AccountAccessConfigResponse} from '../models/accountAccess';

/**
 * Fetches the account-lockout server-config section.
 *
 * @returns TanStack Query result containing the section's three layers.
 *
 * @public
 */
export default function useGetAccountAccessConfig(): UseQueryResult<AccountAccessConfigResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<AccountAccessConfigResponse>({
    queryKey: [SettingsQueryKeys.SERVER_CONFIG, SettingsQueryKeys.ACCOUNT_ACCESS],
    queryFn: async (): Promise<AccountAccessConfigResponse> => {
      const serverUrl: string = getServerUrl();

      const response: {
        data: AccountAccessConfigResponse;
      } = await http.request({
        url: `${serverUrl}/server-config/${SettingsQueryKeys.ACCOUNT_ACCESS}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
  });
}
