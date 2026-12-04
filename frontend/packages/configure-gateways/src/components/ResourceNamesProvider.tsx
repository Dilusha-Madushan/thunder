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
import {useMemo, type JSX, type ReactNode} from 'react';
import useDeploySource from '../api/source';
import DeployQueryKeys from '../constants/query-keys';
import ResourceNamesContext from '../contexts/ResourceNames';
import {resourceNames} from '../explorer/model';
import type {AppliedConfiguration} from '../models/deploy';

/**
 * Names the resources the given gateways run, as their maps name them, for the rows below it whose
 * changes carry no name of their own.
 */
export default function ResourceNamesProvider({
  targetIds,
  children,
}: {
  targetIds: string[];
  children: ReactNode;
}): JSX.Element {
  const source = useDeploySource();
  const results = useQueries({
    queries: targetIds.filter(Boolean).map((targetId: string) => ({
      queryKey: [DeployQueryKeys.APPLIED_CONFIGURATION, targetId],
      queryFn: (): Promise<AppliedConfiguration> => source.appliedConfiguration(targetId),
      staleTime: 30_000,
      retry: false,
    })),
  });
  const stamp = results.map((result) => result.dataUpdatedAt).join();
  const names = useMemo(
    () => new Map(results.flatMap((result) => [...resourceNames(result.data?.resources ?? []).entries()]).reverse()),
    // The results array is new on every render; when each was last read is what changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stamp],
  );
  return <ResourceNamesContext.Provider value={names}>{children}</ResourceNamesContext.Provider>;
}
