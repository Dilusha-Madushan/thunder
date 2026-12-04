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

import {useMutation, useQueryClient, type UseMutationResult} from '@tanstack/react-query';
import {useConfig, useToast} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {useTranslation} from 'react-i18next';
import ResourceSharingQueryKeys from '../constants/resource-sharing-query-keys';
import type {SharingPolicySavePlan} from '../models/organization-access';
import type {SharingPolicyRequest} from '../models/sharing-policy';
import translateOrganizationAccessWording from '../utils/translateOrganizationAccessWording';

/**
 * Carries out a sharing policy save plan against one shareable resource.
 *
 * A replace is a delete followed by a create, because the resource may hold only one owner-issued
 * policy. The two are not atomic: if the create fails, the resource is left unshared, the query is
 * refreshed so the screen shows that, and saving again creates the policy.
 *
 * Failures are left to the caller, which shows them beside the save action.
 *
 * @param resourcePath - The resource's path relative to the server URL, e.g. `applications/<id>`
 * @param wordingNamespace - The i18n namespace holding the resource's own wording, for the success toast
 * @returns TanStack Query mutation that takes a {@link SharingPolicySavePlan}
 *
 * @public
 */
export default function useSaveSharingPolicy(
  resourcePath: string,
  wordingNamespace: string | undefined = undefined,
): UseMutationResult<void, Error, SharingPolicySavePlan> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();
  const {t} = useTranslation();
  const {showToast} = useToast();

  return useMutation<void, Error, SharingPolicySavePlan>({
    mutationFn: async (plan: SharingPolicySavePlan): Promise<void> => {
      const collectionUrl = `${getServerUrl()}/${resourcePath}/sharing-policies`;
      const send = (url: string, method: string, data?: SharingPolicyRequest): Promise<unknown> =>
        http.request({
          url,
          method,
          headers: {'Content-Type': 'application/json'},
          data,
        } as unknown as Parameters<typeof http.request>[0]);

      switch (plan.type) {
        case 'create':
          await send(collectionUrl, 'POST', plan.sections);
          break;
        case 'update':
          await send(`${collectionUrl}/${encodeURIComponent(plan.policyId)}`, 'PUT', {
            ...plan.sections,
            version: plan.version,
          });
          break;
        case 'delete':
          await send(`${collectionUrl}/${encodeURIComponent(plan.policyId)}`, 'DELETE');
          break;
        case 'replace':
          await send(`${collectionUrl}/${encodeURIComponent(plan.policyId)}`, 'DELETE');
          await send(collectionUrl, 'POST', plan.sections);
          break;
        default:
          break;
      }
    },
    onSuccess: () => {
      showToast(translateOrganizationAccessWording(t, wordingNamespace, 'saved'), 'success');
    },
    onSettled: () => {
      queryClient.invalidateQueries({queryKey: [ResourceSharingQueryKeys.SHARING_POLICIES, resourcePath]}).catch(() => {
        // Ignore invalidation errors
      });
    },
  });
}
