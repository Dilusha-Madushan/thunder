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

import type {ServerConfigLayers} from './responses';

/**
 * What an automatic lock holds.
 *
 * `authentication_method` holds only the sign-in method that failed, so wrong passwords do not stop a one-time
 * code. `account` folds every countable failure into one counter and holds every sign-in method.
 *
 * The wire values are the server's: `account` is also the reserved key the shared counter is stored
 * under, and the two are the same string by design. The Console renders labels, never these.
 *
 * @public
 */
export type LockGranularity = 'authentication_method' | 'account';

/**
 * The lock granularities, by name.
 *
 * @public
 */
export const LockGranularities = {
  AUTHENTICATION_METHOD: 'authentication_method',
  ACCOUNT: 'account',
} as const satisfies Record<string, LockGranularity>;

/**
 * The lockout policy of one identity category.
 *
 * Every field is optional because an omitted field inherits the layer beneath it, and omitting is not
 * the same as setting zero: a window of `0` never resets the failure count on time, a lock duration
 * of `0` is held until an operator unlocks, a decay of `0` never resets the escalation, and a
 * `maxConsecutiveFailures` of `0` sets no limit.
 *
 * @public
 */
export interface AccountAccessPolicy {
  enabled?: boolean;
  threshold?: number;
  failureWindowSeconds?: number;
  lockDurationsSeconds?: number[];
  lockDecaySeconds?: number;
  /** Consecutive failures, with no success in between, that hold the method until recovery or an unlock. */
  maxConsecutiveFailures?: number;
}

/**
 * The account access settings for one identity category.
 *
 * @public
 */
export interface AccountAccessCategory {
  lockGranularity?: LockGranularity;
  /** Whether a successful sign-in records `lastLoginAt`. Off unless explicitly enabled. */
  recordLastLogin?: boolean;
  /** How stale the recorded `lastLoginAt` may be before a sign-in writes a new one. `0` writes every time. */
  lastLoginResolutionSeconds?: number;
  default?: AccountAccessPolicy;
  notifications?: AccountAccessNotifications;
}

/**
 * What one category tells the account holder when a lock forms.
 *
 * A sibling of the lockout policy rather than a field inside it: switching the email off must not
 * change a threshold, and switching locking off must not silently drop a notice. Only `user` sends
 * these, so the Console shows them on that card alone.
 *
 * @public
 */
export interface AccountAccessNotifications {
  onLock?: {
    email?: AccountAccessLockEmail;
  };
}

/**
 * The automatic-lock email for one category.
 *
 * The email goes to the user type's primary email, through the default email sender of the
 * `notification` server-config section. A user with no primary email gets none.
 *
 * The Console edits only `enabled`. The templates are set through the server config API, and a save
 * keeps them as stored.
 *
 * @public
 */
export interface AccountAccessLockEmail {
  enabled?: boolean;
  templates?: AccountAccessLockTemplates;
}

/**
 * The automatic-lock email templates: the default pair, and overrides for a lock on every sign-in
 * method and for a lock on one. A field an override leaves out uses the default.
 *
 * @public
 */
export interface AccountAccessLockTemplates extends AccountAccessTemplatePair {
  /** A lock on every sign-in method. */
  account?: AccountAccessTemplatePair;
  /** A lock on one sign-in method, keyed by `credential` or `otp`. */
  methods?: Record<string, AccountAccessTemplatePair>;
}

/**
 * The template handles for a lock that expires and for one that does not.
 *
 * @public
 */
export interface AccountAccessTemplatePair {
  temporary?: string;
  permanent?: string;
}

/**
 * The value of the `accountAccess` server-config section.
 *
 * @public
 */
export interface AccountAccessValue {
  user?: AccountAccessCategory;
  agent?: AccountAccessCategory;
}

/**
 * The categories the Console offers automatic-lock settings for.
 *
 * Applications are absent on purpose: they resolve only at the application plane, where a credential
 * hold is never enforced, so an application can never reach the locked state by any route.
 *
 * @public
 */
export type AccountLockCategory = 'user' | 'agent';

/**
 * The categories in the order the settings page shows them.
 *
 * @public
 */
export const AccountLockCategories: readonly AccountLockCategory[] = ['user', 'agent'] as const;

/**
 * The `accountAccess` section as its three layers.
 *
 * @public
 */
export type AccountAccessConfigResponse = ServerConfigLayers<AccountAccessValue>;
