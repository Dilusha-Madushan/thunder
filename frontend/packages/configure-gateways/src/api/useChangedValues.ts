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

import {useQueries} from '@tanstack/react-query';
import useDeploySource from './source';
import {applyCheckQuery, useApplyCheck} from './useGatewayVersions';
import useProjectScope from '../contexts/ProjectScope';
import type {ChangedValues} from '../models/deploy';

/** What the check of a target's changed values found, or that it could not find out. */
export interface ChangedValuesCheck {
  /** The values changed, undefined until the check answers and when it failed. */
  changed?: ChangedValues;
  /** The check failed, so whether any value changed is not known. */
  failed: boolean;
  /** Runs the check again. */
  retry: () => void;
}

/**
 * The values set on a target since the version it runs was deployed, such as a client secret
 * regenerated or a secret updated in its store. The target fills values in only when a version is
 * deployed, so these take effect once the version it runs is deployed again; the version itself has
 * not changed, so nothing else shows it is owed. A failed check is reported as one, not as no value
 * changed.
 */
export default function useChangedValues(targetId: string, runningVersion: string | undefined): ChangedValuesCheck {
  const check = useApplyCheck(targetId, runningVersion);
  return {
    changed: check.data?.changed,
    failed: check.isError,
    retry: (): void => {
      check.refetch().catch(() => undefined);
    },
  };
}

/** How many values a target holds that were set since its version was deployed. */
export function changedCount(changed: ChangedValues | undefined): number {
  return (changed?.variables?.length ?? 0) + (changed?.secrets?.length ?? 0);
}

/**
 * The targets, of those given with the version each runs, that hold a value set since that version
 * was deployed, so the version takes a deploy again. Read from the same check `useChangedValues`
 * reads, so it costs no request of its own. A target whose check failed or has not answered is not
 * counted.
 */
export function useTargetsWithChangedValues(running: Record<string, string | undefined>): string[] {
  const source = useDeploySource();
  const project = useProjectScope();
  const targetIds = Object.keys(running);
  return useQueries({
    queries: targetIds.map((targetId: string) => applyCheckQuery(source, targetId, running[targetId], project)),
    combine: (results) =>
      targetIds.filter((_targetId: string, index: number) => changedCount(results[index]?.data?.changed) > 0),
  });
}
