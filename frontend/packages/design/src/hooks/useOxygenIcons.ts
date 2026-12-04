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

import {useEffect, useSyncExternalStore} from 'react';
import loadOxygenIcons, {
  getLoadedOxygenIcons,
  subscribeToOxygenIcons,
  type OxygenIconSet,
} from '../utils/loadOxygenIcons';

/**
 * Gives the icon set of `@wso2/oxygen-ui-icons-react`, for code that picks an icon by a name it only
 * knows at runtime. The set is loaded on first use (see {@link loadOxygenIcons}).
 *
 * @example
 * ```tsx
 * const icons = useOxygenIcons();
 * const icon = icons?.get(name);
 * return icon ? <OxygenIcon icon={icon} size={16} /> : null;
 * ```
 *
 * @param enabled - Whether the set is needed; nothing is loaded while it is false.
 * @returns The icon set, or undefined until it has loaded.
 */
export default function useOxygenIcons(enabled = true): OxygenIconSet | undefined {
  // The set comes from the loader's cache, so a load made by any caller reaches this component,
  // including a retry after this component's own load failed.
  const icons = useSyncExternalStore(subscribeToOxygenIcons, getLoadedOxygenIcons);

  useEffect(() => {
    if (icons || !enabled) {
      return;
    }
    loadOxygenIcons().catch(() => {
      // The set stays unloaded until a later load, by this or another component, succeeds.
    });
  }, [icons, enabled]);

  return icons;
}
