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
import DeployQueryKeys from '../constants/query-keys';
import type {AppliedVersion} from '../models/deploy';

export interface AppliedVersions {
  /** What each target runs, by target id; absent while unread or unreadable. */
  byGateway: Record<string, AppliedVersion | undefined>;
  isLoading: boolean;
}

/** Which version each of several targets runs, read together. */
export default function useAppliedVersions(gatewayIds: string[]): AppliedVersions {
  const source = useDeploySource();
  return useQueries({
    queries: gatewayIds.map((gatewayId: string) => ({
      queryKey: [DeployQueryKeys.APPLIED_VERSION, gatewayId],
      queryFn: (): Promise<AppliedVersion> => source.appliedVersion(gatewayId),
      retry: false,
    })),
    combine: (results) => ({
      byGateway: Object.fromEntries(
        gatewayIds.map((gatewayId: string, index: number): [string, AppliedVersion | undefined] => [
          gatewayId,
          results[index]?.data,
        ]),
      ),
      isLoading: results.some((result) => result.isLoading),
    }),
  });
}
