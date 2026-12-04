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
import ConnectionQueryKeys from '../constants/query-keys';
import {ConnectionInstanceCategories, type ConnectionInstance, type ConnectionListResponse} from '../models/connection';

export interface UseEmailProvidersOptions {
  enabled?: boolean;
}

/**
 * Custom hook to fetch email providers from the server.
 *
 * Backed by GET /connections?category=email-provider (server default page size — up to
 * 30 instances; larger deployments would need pagination support added here).
 *
 * @param options - Set `enabled` to false to skip the request
 * @returns TanStack Query result object with email providers data
 *
 * @example
 * ```tsx
 * function ProvidersList() {
 *   const { data, isLoading, error } = useEmailProviders();
 *
 *   if (isLoading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error.message}</div>;
 *
 *   return (
 *     <ul>
 *       {data?.map((provider) => (
 *         <li key={provider.id}>{provider.name}</li>
 *       ))}
 *     </ul>
 *   );
 * }
 * ```
 */
export default function useEmailProviders(options?: UseEmailProvidersOptions): UseQueryResult<ConnectionInstance[]> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<ConnectionInstance[]>({
    queryKey: [ConnectionQueryKeys.CONNECTIONS, ConnectionQueryKeys.EMAIL_PROVIDERS],
    enabled: options?.enabled ?? true,
    queryFn: async (): Promise<ConnectionInstance[]> => {
      const serverUrl: string = getServerUrl();

      const response: {
        data: ConnectionListResponse;
      } = await http.request({
        url: `${serverUrl}/connections?category=${ConnectionInstanceCategories.EMAIL_PROVIDER}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data.connections;
    },
  });
}
