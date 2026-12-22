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

import {ManagedTypes, useManagedProjectId} from '@thunderid/configure-projects';
import type {BasicFlowDefinition} from '../models/responses';

/**
 * React hook for whether a flow's page opens from here: the flow routes lead to the flows of the project that lists
 * flows here, or of the organization outside it, so a flow of another project has no page to link to.
 *
 * @param flow - The flow, or undefined while it is not known
 * @returns Whether to link to the flow's page
 *
 * @public
 */
export default function useFlowOpensHere(flow: Pick<BasicFlowDefinition, 'projectId'> | undefined): boolean {
  const flowProjectId = useManagedProjectId(ManagedTypes.FLOW);
  return flow !== undefined && (flow.projectId ?? '') === (flowProjectId ?? '');
}
