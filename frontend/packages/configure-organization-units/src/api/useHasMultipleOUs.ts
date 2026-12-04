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
 * Without a project, there is a choice when the deployment has more than one organization unit. With a
 * project, the resource can go into the system organization unit or into one of the project's
 * organization units, so there is a choice when the project has any. `ouList` then holds the
 * project's organization units.
 *
 * @param projectId - The project the resource is created in, if any
 */
export default function useHasMultipleOUs(projectId?: string): UseHasMultipleOUsResult {
  const isProjectMode = Boolean(projectId);
  const {
    data: ouData,
    isLoading: isOuLoading,
    isError: isOuError,
    error: ouError,
    refetch: refetchOus,
  } = useGetOrganizationUnits({limit: 2, offset: 0, projectId});
  const ouList = ouData?.organizationUnits ?? [];
  const rootCount = ouData?.totalResults ?? 0;
  const singleRootId = !isProjectMode && rootCount === 1 ? ouList[0]?.id : undefined;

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
  const isChildLookupFailed = Boolean(singleRootId) && isChildError;
  const refetch = useCallback((): void => {
    if (isOuError) void refetchOus();
    if (isChildLookupFailed) void refetchChildren();
  }, [isOuError, isChildLookupFailed, refetchOus, refetchChildren]);

  return {
    hasMultipleOUs: isProjectMode ? rootCount > 0 : hasMultipleRoots || singleRootHasChildren,
    isLoading: isOuLoading || (Boolean(singleRootId) && isChildLoading),
    isError: isOuError || isChildLookupFailed,
    error: (isOuError ? ouError : null) ?? (isChildLookupFailed ? childError : null),
    refetch,
    ouList,
  };
}
