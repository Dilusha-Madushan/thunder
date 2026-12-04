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
 * The value of the `session` server-config section, in whole seconds. A field left out takes the
 * section's built-in default.
 *
 * @public
 */
export interface SessionValue {
  /** How long a session lasts without activity. */
  idleTimeoutSeconds?: number;
  /** How long a session lasts after sign-in, however active it is. */
  absoluteTimeoutSeconds?: number;
}

/**
 * One of the session timeouts.
 *
 * @public
 */
export type SessionTimeoutField = 'idleTimeoutSeconds' | 'absoluteTimeoutSeconds';

/**
 * The session timeouts in the order the card shows them.
 *
 * @public
 */
export const SessionTimeoutFields: readonly SessionTimeoutField[] = ['idleTimeoutSeconds', 'absoluteTimeoutSeconds'];

/**
 * The `session` section as the Console reads it.
 *
 * @public
 */
export type SessionConfigResponse = ServerConfigLayers<SessionValue>;
