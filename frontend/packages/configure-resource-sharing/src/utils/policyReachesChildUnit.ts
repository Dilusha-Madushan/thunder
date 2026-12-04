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

import type {SharingPolicySections} from '../models/sharing-policy';

/**
 * Whether a policy its issuer states reaches one of the issuer's direct children. A direct child is
 * reached only by the issuer's own policy, so its sections decide: every unit or every child unit
 * that does not withhold the child, or a named child unit.
 *
 * @param policy - The sections of a policy the child's parent issued
 * @param childOuId - A direct child of the policy's issuer
 * @returns Whether the policy reaches the child
 *
 * @public
 */
export default function policyReachesChildUnit(policy: SharingPolicySections, childOuId: string): boolean {
  if (policy.allUnits && !policy.allUnits.excludedOuIds?.includes(childOuId)) {
    return true;
  }

  const {childUnits} = policy;
  if (!childUnits) {
    return false;
  }
  if (childUnits.mode === 'all') {
    return !childUnits.excludedOuIds?.includes(childOuId);
  }
  return childUnits.units.some((unit) => unit.ouId === childOuId);
}
