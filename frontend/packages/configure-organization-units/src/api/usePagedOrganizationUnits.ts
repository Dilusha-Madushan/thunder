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

import {useInfiniteQuery, type UseInfiniteQueryResult, type InfiniteData} from '@tanstack/react-query';
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import fetchChildOrganizationUnits from './fetchChildOrganizationUnits';
import fetchOrganizationUnits from './fetchOrganizationUnits';
import OrganizationUnitQueryKeys from '../constants/organization-unit-query-keys';
import type {OrganizationUnitListResponse} from '../models/responses';

const PAGE_SIZE = 50;

/**
 * Loads organization units page by page: the root units of every tree when `parentId` is `null`,
 * otherwise the direct children of `parentId`. Pickers call `fetchNextPage` for "Load more".
 *
 * @param parentId - The unit whose children to load, or `null` for the root units
 * @param enabled - Whether to load
 * @returns TanStack infinite query result of organization unit pages
 *
 * @public
 */
export default function usePagedOrganizationUnits(
  parentId: string | null,
  enabled = true,
): UseInfiniteQueryResult<InfiniteData<OrganizationUnitListResponse>> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useInfiniteQuery({
    queryKey: [
      parentId ? OrganizationUnitQueryKeys.CHILD_ORGANIZATION_UNITS : OrganizationUnitQueryKeys.ORGANIZATION_UNITS,
      'paged',
      parentId,
    ],
    queryFn: ({pageParam}): Promise<OrganizationUnitListResponse> => {
      const params = {limit: PAGE_SIZE, offset: pageParam};
      return parentId
        ? fetchChildOrganizationUnits(http, getServerUrl(), parentId, params)
        : fetchOrganizationUnits(http, getServerUrl(), {...params, includeAll: true});
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) => {
      const loaded = pages.reduce((count, page) => count + page.organizationUnits.length, 0);
      return lastPage.organizationUnits.length > 0 && loaded < lastPage.totalResults ? loaded : undefined;
    },
    enabled,
  });
}
