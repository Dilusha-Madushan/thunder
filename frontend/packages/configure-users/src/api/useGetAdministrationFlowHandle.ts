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
import {
  AdministrationFlowConfigKey,
  resolveAdministrationFlowHandles,
  type AdministrationFlowConfigKeyValue,
  type HttpLike,
} from '@thunderid/utils';
import UserQueryKeys from '../constants/user-query-keys';

/**
 * How long the resolved handles stay fresh. The flow section changes rarely.
 */
const STALE_TIME: number = 5 * 60 * 1000;

/**
 * Reads the handle of the flow the server configures for an action, or an empty string when none is set.
 * Every action shares one read of the `flow` section, so a page offering several actions fetches it once.
 * Reading it needs permission to read the server configuration.
 *
 * @param configKey - The `flow` server-config entry naming the flow
 * @param enabled - Whether to read it. Pass false where the action is not offered.
 * @returns TanStack Query result holding the handle
 */
export default function useGetAdministrationFlowHandle(
  configKey: AdministrationFlowConfigKeyValue,
  enabled: boolean,
): UseQueryResult<string> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<Record<string, string>, Error, string>({
    enabled,
    queryFn: async (): Promise<Record<string, string>> =>
      resolveAdministrationFlowHandles(
        http as unknown as HttpLike,
        getServerUrl(),
        Object.values(AdministrationFlowConfigKey),
      ),
    queryKey: [UserQueryKeys.ADMINISTRATION_FLOW_HANDLES],
    select: (handles) => handles[configKey] ?? '',
    staleTime: STALE_TIME,
  });
}
