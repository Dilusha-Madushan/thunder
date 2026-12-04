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

import {Context, createContext} from 'react';

/**
 * The resources a console leaves out of its views, such as the ones its platform manages. A hidden
 * resource is still deployed with the others.
 *
 * @public
 */
export interface HiddenResources {
  /** OAuth client ids of the applications to hide. */
  applicationClientIds?: string[];
  /** Identifiers of the resource servers to hide. */
  resourceServerIdentifiers?: string[];
  /**
   * Ids of the resources to hide where only a resource's type and id are known, such as a deploy's
   * changes, keyed by resource type, e.g. `application` or `resource_server`.
   */
  ids?: Record<string, string[]>;
}

/**
 * React context carrying the resources a console hides.
 *
 * Defaults to an empty object, so a feature package rendered without a `HiddenResourcesProvider`
 * hides nothing.
 *
 * @public
 */
const HiddenResourcesContext: Context<HiddenResources> = createContext<HiddenResources>({});

export default HiddenResourcesContext;
