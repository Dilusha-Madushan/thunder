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

/**
 * A role a user share can mandate in a child unit.
 */
export interface MandatableRole {
  id: string;
  name: string;
  description?: string;
  /**
   * The unit that owns the role.
   */
  ouId: string;
}

/**
 * What a user share can mandate in one child unit.
 */
export interface MandatableRoles {
  /**
   * The issuer's own roles shared with the unit.
   */
  candidates: MandatableRole[];
  /**
   * The name of every role the issuer can see, keyed by role ID, to name a mandated role that is no
   * longer a candidate.
   */
  names: Record<string, string>;
}
