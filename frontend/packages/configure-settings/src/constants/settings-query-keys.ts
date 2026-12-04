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
 * Query key constants for the settings feature cache management.
 */
const SettingsQueryKeys = {
  /** Base key for all server-config section queries */
  SERVER_CONFIG: 'server-config',
  /** Name segment for the CORS section */
  CORS: 'cors',
  /** Name segment for the CSP section */
  CSP: 'csp',
  /** Name segment for the account-lockout section */
  ACCOUNT_ACCESS: 'accountAccess',
  /** Name segment for the session timeouts section */
  SESSION: 'session',
} as const;

export default SettingsQueryKeys;
