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

import type {TFunction} from 'i18next';

/**
 * The lifecycle operations an operator can run against an identity. Locking is automatic only.
 */
export type LifecycleOperation = 'unlock' | 'suspend' | 'unsuspend';

/**
 * The identity categories the lifecycle operations apply to.
 */
export type LifecycleCategory = 'user' | 'agent' | 'application';

/**
 * What the Actions menu offers: one operation, or a release and an unlock in one step.
 */
export type LifecycleAction = LifecycleOperation | 'unsuspendAndUnlock';

/**
 * The operations each action runs, in order. Unlock runs last to clear the lock unsuspend leaves.
 */
export const LIFECYCLE_ACTION_STEPS: Record<LifecycleAction, LifecycleOperation[]> = {
  suspend: ['suspend'],
  unlock: ['unlock'],
  unsuspend: ['unsuspend'],
  unsuspendAndUnlock: ['unsuspend', 'unlock'],
};

/**
 * The name of an action, used by the Actions menu and the confirm button.
 */
export function lifecycleActionLabel(action: LifecycleAction, t: TFunction): string {
  switch (action) {
    case 'unlock':
      return t('common:accountStatus.unlock.action', 'Unlock');
    case 'unsuspend':
      return t('common:accountStatus.unsuspend.action', 'Unsuspend');
    case 'unsuspendAndUnlock':
      return t('common:accountStatus.unsuspendAndUnlock.action', 'Unsuspend and unlock');
    default:
      return t('common:accountStatus.suspend.action', 'Suspend');
  }
}

/**
 * A multi-step action that failed after an earlier step had already changed the record.
 */
export class LifecycleActionIncompleteError extends Error {
  constructor(cause: unknown) {
    super('A later step of the lifecycle action failed', {cause});
    this.name = 'LifecycleActionIncompleteError';
  }
}
