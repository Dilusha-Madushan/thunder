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
import HiddenResourcesContext, {type HiddenResources} from './HiddenResourcesContext';

/**
 * Props for the HiddenResourcesProvider component.
 *
 * @public
 */
export interface HiddenResourcesProviderProps extends PropsWithChildren {
  /** The resources the feature packages beneath it leave out of their views. */
  hidden: HiddenResources;
}

/**
 * Declares the resources the feature packages beneath it leave out of their views.
 *
 * @example
 * ```tsx
 * <HiddenResourcesProvider hidden={{applicationClientIds: ['ADMIN_CONSOLE']}}>
 *   <Routes />
 * </HiddenResourcesProvider>
 * ```
 *
 * @public
 */
export default function HiddenResourcesProvider({hidden, children}: HiddenResourcesProviderProps): JSX.Element {
  return <HiddenResourcesContext.Provider value={hidden}>{children}</HiddenResourcesContext.Provider>;
}
