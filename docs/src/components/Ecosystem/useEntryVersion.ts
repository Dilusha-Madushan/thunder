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

import {useEffect, useState} from 'react';
import {isAvailable} from './presentation';
import type {EcosystemEntry} from '@site/src/types/ecosystem';

/**
 * Resolves the version shown on a card and in a detail page hero.
 *
 * A pinned `version` in the registry wins. Otherwise npm packages are looked up
 * live, so a release shows up without a docs change. Everything else (Maven,
 * CocoaPods, pub, plugins) has no equivalent anonymous endpoint, so it renders
 * without a version rather than with a stale one.
 */
export default function useEntryVersion(entry: EcosystemEntry): string | undefined {
  const [fetched, setFetched] = useState<string>();
  const pinned = entry.version;
  const shouldFetch = !pinned && isAvailable(entry) && entry.package.manager === 'npm';
  const packageName = entry.package.name;

  useEffect(() => {
    if (!shouldFetch) return undefined;
    let active = true;
    fetch(`https://registry.npmjs.org/${packageName}/latest`)
      .then((res) => res.json())
      .then((data: {version?: string}) => {
        if (active && data.version) setFetched(`v${data.version}`);
      })
      .catch(() => {
        // A registry hiccup just means no version chip; nothing else depends on it.
      });
    return () => {
      active = false;
    };
  }, [shouldFetch, packageName]);

  return pinned ?? fetched;
}
