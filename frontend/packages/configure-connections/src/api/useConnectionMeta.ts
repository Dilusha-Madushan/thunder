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
import type {ConnectionMetaResponse, ConnectionType, ConnectionMetaVendor} from '../models/connection';

/**
 * Fetches what a connection vendor can be configured with.
 *
 * Backed by GET /connections/meta?vendor={vendor}, which answers with a list holding that vendor
 * alone; the hook unwraps it to the vendor's entry. Only authentication is described today: the
 * methods the vendor supports and the fields each takes. Rendering from this rather than from a
 * hardcoded list is what lets a method the console was not built against still appear.
 *
 * @param vendor - The connection type to describe. Pass undefined to skip the request.
 * @returns TanStack Query result carrying the vendor's metadata, or undefined if the server
 * does not describe it
 *
 * @example
 * ```tsx
 * const {data} = useConnectionMeta('email-smtp');
 * const methods = data?.authentication.methods ?? [];
 * ```
 */
export default function useConnectionMeta(vendor?: ConnectionType): UseQueryResult<ConnectionMetaVendor | undefined> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<ConnectionMetaResponse, Error, ConnectionMetaVendor | undefined>({
    enabled: Boolean(vendor),
    queryKey: [ConnectionQueryKeys.CONNECTIONS, ConnectionQueryKeys.CONNECTION_META, vendor],
    queryFn: async (): Promise<ConnectionMetaResponse> => {
      const serverUrl: string = getServerUrl();

      const response: {
        data: ConnectionMetaResponse;
      } = await http.request({
        url: `${serverUrl}/connections/meta?vendor=${vendor}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    select: (data: ConnectionMetaResponse): ConnectionMetaVendor | undefined =>
      data.vendors.find((entry: ConnectionMetaVendor) => entry.vendor === vendor),
  });
}
