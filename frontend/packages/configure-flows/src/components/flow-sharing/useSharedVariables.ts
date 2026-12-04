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

import {useGetSharingPolicies} from '@thunderid/configure-resource-sharing';
import {useMemo} from 'react';
import type {SharedFlow} from './FlowSharingDialog';
import {sharedVariableIdentifiers} from './variableRules';

/**
 * The identifiers of the variables the sharing policies of a flow state a rule for.
 *
 * @param flow - The flow being edited, or `undefined` for one that is not saved yet and so is not shared
 * @returns The identifiers the policies name
 */
export default function useSharedVariables(flow: SharedFlow | undefined): Set<string> {
  const {data} = useGetSharingPolicies(`flows/${flow?.id ?? ''}`, flow !== undefined);

  return useMemo(() => sharedVariableIdentifiers(data), [data]);
}
