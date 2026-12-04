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
import AdministrationContext, {type AdministrationConfig} from './AdministrationContext';

/**
 * Props for the AdministrationProvider component.
 *
 * @public
 */
export interface AdministrationProviderProps extends PropsWithChildren {
  /** How administration operations run beneath this provider. */
  administration: AdministrationConfig;
}

/**
 * Declares how operations that change state are carried out by the feature packages beneath it.
 *
 * This is the shape a shell will eventually express through feature composition. Until that
 * exists, a console supplies it here, which lets a package adopt the option now without any of
 * them learning which plane they are running on.
 *
 * @example
 * A console whose deployment holds configuration only, so nothing has sessions to clean up,
 * except for client secrets, whose regeneration still runs through the flow:
 * ```tsx
 * <AdministrationProvider
 *   administration={{
 *     mode: AdministrationModes.NATIVE,
 *     features: {applications: {operations: {regenerateSecret: AdministrationModes.FLOW}}},
 *   }}
 * >
 *   <Routes />
 * </AdministrationProvider>
 * ```
 *
 * @public
 */
export default function AdministrationProvider({administration, children}: AdministrationProviderProps): JSX.Element {
  return <AdministrationContext.Provider value={administration}>{children}</AdministrationContext.Provider>;
}
