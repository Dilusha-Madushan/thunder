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
import AuthorizationDetailTypeQueryKeys from '../constants/authorization-detail-type-query-keys';
import type {AuthorizationDetailType} from '../models/authorization-detail-type';

export default function useGetAuthorizationDetailType(id: string): UseQueryResult<AuthorizationDetailType> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<AuthorizationDetailType>({
    queryKey: [AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPE, id],
    queryFn: async (): Promise<AuthorizationDetailType> => {
      const serverUrl = getServerUrl();
      const response: {data: AuthorizationDetailType} = await http.request({
        url: `${serverUrl}/authorization-detail-types/${id}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);
      return response.data;
    },
    enabled: Boolean(id),
    // A schema's properties are listed in the order the consent screen shows them, which structural
    // sharing would lose by keeping the earlier object whenever only the order changed.
    structuralSharing: false,
  });
}
