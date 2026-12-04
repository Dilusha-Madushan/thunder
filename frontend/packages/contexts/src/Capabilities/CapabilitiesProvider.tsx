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

import type {JSX, PropsWithChildren} from 'react';
import CapabilitiesContext, {type Capabilities} from './CapabilitiesContext';

/**
 * Props for the CapabilitiesProvider component.
 *
 * @public
 */
export interface CapabilitiesProviderProps extends PropsWithChildren {
  /** What the signed-in admin may do, as the host app read it. */
  capabilities: Capabilities;
}

/**
 * Supplies the signed-in admin's capabilities to the feature packages beneath it, so they offer only the
 * actions the admin may perform.
 *
 * @public
 */
export default function CapabilitiesProvider({capabilities, children}: CapabilitiesProviderProps): JSX.Element {
  return <CapabilitiesContext.Provider value={capabilities}>{children}</CapabilitiesContext.Provider>;
}
