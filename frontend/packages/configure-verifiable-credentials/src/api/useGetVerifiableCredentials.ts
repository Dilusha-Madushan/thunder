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
import VerifiableCredentialQueryKeys from '../constants/vc-query-keys';
import type {VCListResponse} from '../models/vc';

/**
 * Fetches the OpenID4VCI credential configurations: every configuration, or only a project's when a project ID is
 * given.
 *
 * @param projectId - List only the credential configurations of this project
 * @param includeAll - Without a project, also list the credential configurations of every project
 */
export default function useGetVerifiableCredentials(
  projectId?: string,
  includeAll?: boolean,
): UseQueryResult<VCListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<VCListResponse>({
    queryKey: [
      VerifiableCredentialQueryKeys.VCS,
      ...(projectId ? [{projectId}] : []),
      ...(includeAll ? [{includeAll}] : []),
    ],
    queryFn: async (): Promise<VCListResponse> => {
      const serverUrl: string = getServerUrl();
      const params = new URLSearchParams({
        ...(projectId ? {projectId} : {}),
        ...(includeAll ? {includeAll: 'true'} : {}),
      });
      const search: string = params.toString();
      const query: string = search ? `?${search}` : '';
      const response: {data: VCListResponse} = await http.request({
        url: `${serverUrl}/openid4vci/credential-configurations${query}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data ?? [];
    },
  });
}
