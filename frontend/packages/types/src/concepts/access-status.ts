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
 * Effective access status, with precedence `SUSPENDED` > `EXPIRED` > `LOCKED` > `ACTIVE`. Applications are never
 * `LOCKED`. `EXPIRED` means the identity's lifespan has ended.
 *
 * @public
 */
export type AccessStatus = 'ACTIVE' | 'LOCKED' | 'SUSPENDED' | 'EXPIRED';

/**
 * What put an identity into the status it reports. Reported on a management read only.
 *
 * @public
 */
export type AccessHoldReason =
  | 'FAILED_ATTEMPTS'
  | 'SUSPENSION_RELEASE_LOCK'
  | 'ADMINISTRATIVE_SUSPENSION'
  | 'LIFESPAN_ENDED'
  | 'OWNER_SUSPENSION'
  | 'CASCADED_SUSPENSION';

/**
 * Who placed a suspension: an administrator of the organization, the identity's owner, or a cascade from the
 * identity it depends on.
 *
 * @public
 */
export type SuspensionAppliedBy = 'organization' | 'owner' | 'cascade';

/**
 * One live automatic lock: the authentication method it holds, and when it lifts.
 *
 * @public
 */
export interface AccessLockedMethod {
  /**
   * The authentication method this lock holds, or `account` for all of them.
   */
  method: string;
  /**
   * When this lock lifts on its own. Absent when it lasts until released.
   */
  expiresAt?: string;
}

/**
 * What a management read says about a status beyond its name. Absent when there is nothing to add.
 *
 * @public
 */
export interface AccessStatusDetails {
  /**
   * What produced the status.
   */
  reason?: AccessHoldReason;
  /**
   * When an administrative hold was placed, or when the lifespan ended. Absent for an automatic lock.
   */
  since?: string;
  /**
   * The operator's optional note on the hold. Render as text, never as markup.
   */
  operatorNote?: string;
  /**
   * Who placed the suspensions in force. Absent for a status that is not a suspension.
   */
  appliedBy?: SuspensionAppliedBy[];
  /**
   * Every live automatic lock. Absent for a status that is not a lock.
   */
  lockedMethods?: AccessLockedMethod[];
}

/**
 * The status a management read carries: the name, and what is behind it.
 *
 * @public
 */
export interface AccessStatusReport {
  /**
   * The effective status.
   */
  value: AccessStatus;
  /**
   * What produced it and what will clear it. Absent when there is nothing to add.
   */
  details?: AccessStatusDetails;
}
