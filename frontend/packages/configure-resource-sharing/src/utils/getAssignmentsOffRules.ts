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

import type {AssignmentsOffRules} from '../models/organization-access';
import type {SharingOverlayRules, SharingPolicySections} from '../models/sharing-policy';

const isOff = (rules: SharingOverlayRules | undefined): boolean => rules?.assignments?.editable === false;

/**
 * Reports where a set of sections turns assignments off, the rule a role's policy can carry.
 *
 * @param sections - The sections to read
 * @returns The sections and named units whose organization units can't assign the role
 */
export default function getAssignmentsOffRules(sections: SharingPolicySections): AssignmentsOffRules {
  const {allUnits, childUnits, otherTreeRoots} = sections;
  const namedUnits = [
    ...(childUnits?.mode === 'selected' ? childUnits.units : []),
    ...(otherTreeRoots?.mode === 'selected' ? otherTreeRoots.units : []),
  ];

  return {
    everyUnit: isOff(allUnits?.overlayRules),
    allChildUnits: childUnits?.mode === 'all' && isOff(childUnits.overlayRules),
    everyTree: otherTreeRoots?.mode === 'all' && isOff(otherTreeRoots.overlayRules),
    ouIds: namedUnits.filter((unit) => isOff(unit.overlayRules)).map((unit) => unit.ouId),
  };
}
