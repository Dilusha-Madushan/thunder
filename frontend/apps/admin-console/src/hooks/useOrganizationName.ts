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

import {useQuery} from '@tanstack/react-query';
import {getOrganizationUnit, useManagementRequestConfig, useUser, type OrganizationUnit} from '@thunderid/react';

/**
 * The organization unit the signed-in admin manages, by the friendliest label available: its name,
 * then its handle. Read from the token when it carries them, otherwise looked up by the token's
 * organization unit ID.
 *
 * @returns The label, or `undefined` while it loads or when none is known.
 */
export default function useOrganizationName(): string | undefined {
  const {flattenedProfile} = useUser();
  const config = useManagementRequestConfig('organizationUnits');
  const profile = (flattenedProfile ?? {}) as {ouHandle?: unknown; ouId?: unknown; ouName?: unknown};
  const fromToken: string | undefined = [profile.ouName, profile.ouHandle].find(
    (value: unknown): value is string => typeof value === 'string' && value.length > 0,
  );
  const ouId: string = typeof profile.ouId === 'string' ? profile.ouId : '';

  const {data} = useQuery<OrganizationUnit>({
    enabled: !fromToken && Boolean(ouId),
    queryFn: (): Promise<OrganizationUnit> => getOrganizationUnit({...config, ouId}),
    queryKey: ['organization-unit', ouId],
    staleTime: Infinity,
  });

  return fromToken ?? data?.name ?? data?.handle;
}
