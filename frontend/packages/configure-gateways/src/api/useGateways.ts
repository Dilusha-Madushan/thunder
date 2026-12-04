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
import useDeploySource from './source';
import DeployQueryKeys from '../constants/query-keys';
import type {Gateway} from '../models/gateway';

/** The targets configuration runs on, the default one first: a control plane's gateways by default. */
export default function useGateways(): UseQueryResult<Gateway[]> {
  const source = useDeploySource();
  return useQuery<Gateway[]>({
    queryKey: [DeployQueryKeys.GATEWAYS],
    queryFn: (): Promise<Gateway[]> => source.targets(),
    staleTime: 60_000,
  });
}
