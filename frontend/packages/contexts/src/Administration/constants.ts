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
 * The modes an operation that changes state can run in.
 *
 * Use these constants rather than the bare strings, so a console and the packages it mounts agree
 * on one spelling.
 *
 * @public
 * @example
 * ```tsx
 * <AdministrationProvider administration={{mode: AdministrationModes.NATIVE}}>
 * ```
 */
export const AdministrationModes = {
  /**
   * Run the operation through the configured administration flow. The flow handles the runtime
   * side first, for example revoking tokens and ending live sessions, and then changes the record.
   */
  FLOW: 'flow',
  /**
   * Call the management API directly, with no flow involved. Suited to a console whose deployment
   * holds configuration only and has no tokens or sessions to clean up.
   */
  NATIVE: 'native',
} as const;

/**
 * How an operation that changes state is carried out.
 *
 * @public
 */
export type AdministrationMode = (typeof AdministrationModes)[keyof typeof AdministrationModes];
