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

import {keepPreviousData, useQuery, type UseQueryResult} from '@tanstack/react-query';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import AuthorizationDetailTypeQueryKeys from '../constants/authorization-detail-type-query-keys';
import type {AuthorizationDetailTypeListResponse} from '../models/authorization-detail-type';

/**
 * Fetches a page of the authorization details types: every type, or only a project's when a project ID is given.
 */
export default function useGetAuthorizationDetailTypes(params?: {
  limit?: number;
  offset?: number;
  /** List only the types of this project. */
  projectId?: string;
  /** Without a project, also list the types of every project. */
  includeAll?: boolean;
}): UseQueryResult<AuthorizationDetailTypeListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {limit = 100, offset = 0, projectId, includeAll} = params ?? {};

  return useQuery<AuthorizationDetailTypeListResponse>({
    queryKey: [
      AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPES,
      {limit, offset, ...(projectId ? {projectId} : {}), ...(includeAll ? {includeAll} : {})},
    ],
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<AuthorizationDetailTypeListResponse> => {
      const serverUrl = getServerUrl();
      const queryParams = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
        ...(projectId ? {projectId} : {}),
        ...(includeAll ? {includeAll: 'true'} : {}),
      });
      const response: {data: AuthorizationDetailTypeListResponse} = await http.request({
        url: `${serverUrl}/authorization-detail-types?${queryParams.toString()}`,
        method: 'GET',
      } as unknown as Parameters<typeof http.request>[0]);
      return response.data;
    },
  });
}
