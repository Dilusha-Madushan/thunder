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

import {useContext, useMemo} from 'react';
import HiddenResourcesContext from './HiddenResourcesContext';

/**
 * Checks for whether a resource is hidden from the console's views. Values are matched ignoring case,
 * and a missing value is never hidden.
 *
 * @public
 */
export interface HiddenResourceChecks {
  /** Whether the application with this OAuth client id is hidden. */
  isHiddenApplication: (clientId: string | undefined) => boolean;
  /** Whether the resource server with this identifier is hidden. */
  isHiddenResourceServer: (identifier: string | undefined) => boolean;
  /** Whether the resource of this type, e.g. `application`, with this id is hidden. */
  isHiddenResource: (resourceType: string, id: string | undefined) => boolean;
}

/**
 * Whether a value is in a list, ignoring case.
 *
 * @param list - The values to look in.
 * @param value - The value to look for; a missing one is never found.
 */
function includesIgnoringCase(list: string[] | undefined, value: string | undefined): boolean {
  if (!value || !list) {
    return false;
  }
  const normalized = value.toLowerCase();
  return list.some((entry: string) => entry.toLowerCase() === normalized);
}

/**
 * React hook for checking whether a resource is hidden, as the nearest `HiddenResourcesProvider`
 * declares. Without one, nothing is hidden.
 *
 * @public
 */
export default function useHiddenResources(): HiddenResourceChecks {
  const hidden = useContext(HiddenResourcesContext);

  return useMemo(
    () => ({
      isHiddenApplication: (clientId: string | undefined): boolean =>
        includesIgnoringCase(hidden.applicationClientIds, clientId),
      isHiddenResourceServer: (identifier: string | undefined): boolean =>
        includesIgnoringCase(hidden.resourceServerIdentifiers, identifier),
      isHiddenResource: (resourceType: string, id: string | undefined): boolean =>
        includesIgnoringCase(hidden.ids?.[resourceType], id),
    }),
    [hidden],
  );
}
