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
import {useMemo} from 'react';
import useDeploySource from './source';
import DeployQueryKeys from '../constants/query-keys';
import type {Master, MasterEntry, ResourceHistory} from '../models/deploy';

/** What a target holds, resource by resource: its master, with every entry. */
export function useMaster(targetId: string, enabled = true): UseQueryResult<Master> {
  const source = useDeploySource();
  return useQuery<Master>({
    queryKey: [DeployQueryKeys.MASTER, targetId],
    queryFn: (): Promise<Master> => source.master(targetId),
    enabled: enabled && Boolean(targetId),
    retry: false,
  });
}

/** A target's masters, newest first, without their entries. */
export function useMasterHistory(targetId: string, enabled = true): UseQueryResult<Master[]> {
  const source = useDeploySource();
  return useQuery<Master[]>({
    queryKey: [DeployQueryKeys.MASTER_HISTORY, targetId],
    queryFn: (): Promise<Master[]> => source.masterHistory(targetId),
    enabled: enabled && Boolean(targetId),
    retry: false,
  });
}

/** One resource's entry across a target's masters, newest first. */
export function useResourceHistory(targetId: string, key: string | null): UseQueryResult<ResourceHistory> {
  const source = useDeploySource();
  return useQuery<ResourceHistory>({
    queryKey: [DeployQueryKeys.RESOURCE_HISTORY, targetId, key],
    queryFn: (): Promise<ResourceHistory> => source.resourceHistory(targetId, key ?? ''),
    enabled: Boolean(targetId) && Boolean(key),
    retry: false,
  });
}

/**
 * The resources a target refused on its last deploy of each, as its master records them: the target
 * does not run them as the version has them, and every diff offers them again.
 */
export function useRefused(targetId: string): MasterEntry[] {
  const master = useMaster(targetId);
  return useMemo(
    () => (master.data?.entries ?? []).filter((entry: MasterEntry) => entry.state === 'failed'),
    [master.data],
  );
}
