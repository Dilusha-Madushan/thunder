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

import {useCallback} from 'react';
import useGetChildOrganizationUnits from './useGetChildOrganizationUnits';
import useGetOrganizationUnits from './useGetOrganizationUnits';
import type {OrganizationUnit} from '../models/organization-unit';

interface UseHasMultipleOUsResult {
  hasMultipleOUs: boolean;
  isLoading: boolean;
  /** True when a lookup failed, so the answer in `hasMultipleOUs` and `ouList` may be incomplete. */
  isError: boolean;
  /** The failed lookup's error, or null while every lookup succeeds. */
  error: Error | null;
  /** Retries the lookups that failed. */
  refetch: () => void;
  ouList: OrganizationUnit[];
}

/**
 * Tells whether creating a resource needs an organization unit choice.
 *
 * There is a choice when the deployment has more than one organization unit. A resource created in a
 * project can go into any organization unit, so the project's own and other projects' organization units
 * count too. `ouList` holds the first root organization units.
 *
 * @param projectId - The project the resource is created in, if any
 */
export default function useHasMultipleOUs(projectId?: string): UseHasMultipleOUsResult {
  const {
    data: ouData,
    isLoading: isOuLoading,
    isError: isOuError,
    error: ouError,
    refetch: refetchOus,
  } = useGetOrganizationUnits({limit: 2, offset: 0, ...(projectId ? {includeAll: true} : {})});
  const ouList = ouData?.organizationUnits ?? [];
  const rootCount = ouData?.totalResults ?? 0;
  const singleRootId = rootCount === 1 ? ouList[0]?.id : undefined;

  const {
    data: childData,
    isLoading: isChildLoading,
    isError: isChildError,
    error: childError,
    refetch: refetchChildren,
  } = useGetChildOrganizationUnits(singleRootId, {
    limit: 1,
    offset: 0,
  });

  const hasMultipleRoots = rootCount > 1;
  const singleRootHasChildren = rootCount === 1 && (childData?.totalResults ?? 0) > 0;
  // A refetch that fails keeps what was read, so only a lookup with nothing read counts as failed; an open wizard is
  // not sent back to its error for it.
  const isRootLookupFailed = isOuError && !ouData;
  const isChildLookupFailed = Boolean(singleRootId) && isChildError && !childData;
  const refetch = useCallback((): void => {
    if (isRootLookupFailed) void refetchOus();
    if (isChildLookupFailed) void refetchChildren();
  }, [isRootLookupFailed, isChildLookupFailed, refetchOus, refetchChildren]);

  return {
    hasMultipleOUs: hasMultipleRoots || singleRootHasChildren,
    isLoading: isOuLoading || (Boolean(singleRootId) && isChildLoading),
    isError: isRootLookupFailed || isChildLookupFailed,
    error: (isRootLookupFailed ? ouError : null) ?? (isChildLookupFailed ? childError : null),
    refetch,
    ouList,
  };
}
