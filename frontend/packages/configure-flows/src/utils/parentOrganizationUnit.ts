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

import {FlowType} from '../models/flows';
import type {FlowNode} from '../models/responses';
import {ExecutionTypes} from '../models/steps';

/** Parent OU a Resolve OU step carries until the organization unit its flow was created in is known. */
export const PARENT_OU_ID_PLACEHOLDER = '{{PARENT_OU_ID}}';

/**
 * Whether a parent OU is unset: missing, blank, or the placeholder.
 */
export const isParentOrganizationUnitUnset = (value: unknown): boolean =>
  typeof value !== 'string' || value.trim() === '' || value === PARENT_OU_ID_PLACEHOLDER;

/**
 * Sets the parent OU of every Resolve OU step that prompts in a sign-in flow and has none to `ouId`, the organization
 * unit the flow is created in. The server requires a parent there. Returns `nodes` itself when no step changes.
 */
export const fillParentOrganizationUnit = (nodes: FlowNode[], flowType: FlowType, ouId: string): FlowNode[] => {
  if (flowType !== FlowType.AUTHENTICATION) {
    return nodes;
  }

  let changed = false;
  const filled = nodes.map((node: FlowNode) => {
    if (
      node.executor?.name !== ExecutionTypes.OUResolverExecutor ||
      node.properties?.['resolveFrom'] !== 'prompt' ||
      !isParentOrganizationUnitUnset(node.properties['parentOuId'])
    ) {
      return node;
    }
    changed = true;

    return {...node, properties: {...node.properties, parentOuId: ouId}};
  });

  return changed ? filled : nodes;
};
