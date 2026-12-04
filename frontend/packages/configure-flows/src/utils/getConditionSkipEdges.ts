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

import {MarkerType, type Edge, type Node} from '@xyflow/react';
import VisualFlowConstants from '../constants/VisualFlowConstants';
import {StepTypes, type StepData} from '../models/steps';

/**
 * Derives display-only edges from node conditions.
 */
export default function getConditionSkipEdges(nodes: Node[], label: string, edgeType: string): Edge[] {
  const nodeIds = new Set(nodes.map(({id}) => id));
  return nodes.flatMap(({id, data, type}): Edge[] => {
    const target = (data as StepData).condition?.onSkip;
    if (!target || !nodeIds.has(target)) {
      return [];
    }

    return [
      {
        id: `condition-skip:${id}`,
        source: id,
        sourceHandle:
          type === StepTypes.Execution ? `${id}${VisualFlowConstants.FLOW_BUILDER_NEXT_HANDLE_SUFFIX}` : null,
        target,
        type: edgeType,
        label,
        ariaLabel: label,
        data: {conditionSkip: true},
        deletable: false,
        reconnectable: false,
        selectable: false,
        markerEnd: {type: MarkerType.Arrow},
        style: {strokeDasharray: '5 4'},
      },
    ];
  });
}
