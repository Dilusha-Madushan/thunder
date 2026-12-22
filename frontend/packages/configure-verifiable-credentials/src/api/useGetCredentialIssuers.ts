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
import CredentialIssuerQueryKeys from '../constants/credential-issuer-query-keys';
import type {CredentialIssuer} from '../models/credential-issuer';

/**
 * The most credential issuers one request returns, which is the most the server allows a page to hold.
 */
const CREDENTIAL_ISSUERS_LIMIT = 100;

/**
 * Fetches the credential issuer connections a presentation definition can trust
 * (GET /connections?category=credential-issuer). When the organization unit that owns the definition is given,
 * only the connections it owns or was shared are listed, which are the ones the server accepts for the definition.
 *
 * @param ouId - The organization unit that owns the definition, or `undefined` while it is not known
 * @returns The credential issuer connections and the state of loading them.
 */
export default function useGetCredentialIssuers(
  ouId: string | undefined = undefined,
): UseQueryResult<CredentialIssuer[]> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<CredentialIssuer[]>({
    queryKey: [CredentialIssuerQueryKeys.CREDENTIAL_ISSUERS, ouId],
    queryFn: async (): Promise<CredentialIssuer[]> => {
      const searchParams: URLSearchParams = new URLSearchParams({
        category: 'credential-issuer',
        limit: String(CREDENTIAL_ISSUERS_LIMIT),
      });
      if (ouId) {
        searchParams.set('filter', `ouId eq "${ouId}"`);
      }
      const response: {data: {connections?: CredentialIssuer[]}} = await http.request({
        url: `${getServerUrl()}/connections?${searchParams.toString()}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data.connections ?? [];
    },
  });
}
