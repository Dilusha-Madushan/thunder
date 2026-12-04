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

import type {UseQueryResult} from '@tanstack/react-query';
import {useLifecycleFlows} from '@thunderid/components';
import type {AdministrationFlowConfigKeyValue, BasicFlowSummary} from '@thunderid/utils';
import {useCallback} from 'react';
import type {AccountLifecycleFlows} from '../models/accountLifecycleFlows';

/**
 * Lists the administration flows behind the given lifecycle purposes, from the resolution the record
 * pages read. Nothing is read when no purpose is given.
 *
 * @param purposes - The lifecycle purposes to list, in display order
 * @returns TanStack Query result holding each distinct flow, and the purposes no existing flow serves
 *
 * @public
 */
export default function useGetAccountLifecycleFlows(
  purposes: readonly AdministrationFlowConfigKeyValue[],
): UseQueryResult<AccountLifecycleFlows, Error> {
  const select = useCallback(
    (resolved: Record<string, BasicFlowSummary>): AccountLifecycleFlows => {
      // Keyed by id, so a flow several purposes share is listed once.
      const flows = new Map<string, BasicFlowSummary>();
      purposes.forEach((purpose) => {
        const flow: BasicFlowSummary | undefined = resolved[purpose];
        if (flow) {
          flows.set(flow.id, flow);
        }
      });
      return {flows: [...flows.values()], unconfigured: purposes.filter((purpose) => !resolved[purpose])};
    },
    [purposes],
  );

  return useLifecycleFlows({enabled: purposes.length > 0, select});
}
