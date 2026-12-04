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

import {useContext} from 'react';
import RuntimeEnvironmentsContext, {type RuntimeEnvironmentsContextType} from './RuntimeEnvironmentsContext';

/**
 * React hook returning the environments an application's configuration is deployed to, in the order a
 * change moves through them, with a way to read what each holds.
 *
 * Use it to show what differs between environments, such as an application's client ID and runtime
 * endpoints. A console serving a single deployment provides none, so callers fall back to
 * `useRuntimeUrl` and the resource as the console reads it.
 *
 * @returns The environments, or undefined where the console provides none
 *
 * @example
 * ```tsx
 * const environments = useRuntimeEnvironments()?.environments ?? [];
 * ```
 *
 * @public
 */
export default function useRuntimeEnvironments(): RuntimeEnvironmentsContextType | undefined {
  return useContext(RuntimeEnvironmentsContext);
}
