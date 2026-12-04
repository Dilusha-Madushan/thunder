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

interface EcosystemRelease {
  packageId: string;
  publishedDateLabel: string | null;
  type: 'sdk' | 'sample';
}

/**
 * Facts about a package that would go stale if written into the registry:
 * how often it is downloaded, and when it was last published.
 *
 * Both come from sources the project already has. Downloads are read live from
 * the npm registry's public endpoint; the published date comes from
 * `static/data/ecosystem-releases.json`, which `scripts/generate-ecosystem-releases.mjs`
 * builds from each SDK repo's own releases. Either may be unavailable, and the
 * hero simply omits the line rather than showing a guess.
 */
export default function useEntryFacts(entry: EcosystemEntry): {downloads?: string; updated?: string} {
  const [downloads, setDownloads] = useState<string>();
  const [updated, setUpdated] = useState<string>();

  const isNpm = entry.package.manager === 'npm' && isAvailable(entry);
  const packageName = entry.package.name;
  const {id} = entry;

  useEffect(() => {
    if (!isNpm) return undefined;
    let active = true;
    fetch(`https://api.npmjs.org/downloads/point/last-week/${packageName}`)
      .then((res) => res.json())
      .then((data: {downloads?: number}) => {
        if (!active || typeof data.downloads !== 'number' || data.downloads <= 0) return;
        const count =
          data.downloads >= 1000 ? `${(data.downloads / 1000).toFixed(1)}K` : String(data.downloads);
        setDownloads(`${count} weekly downloads`);
      })
      .catch(() => {
        // No downloads line; nothing else depends on it.
      });
    return () => {
      active = false;
    };
  }, [isNpm, packageName]);

  useEffect(() => {
    let active = true;
    fetch('/data/ecosystem-releases.json')
      .then((res) => res.json())
      .then((data: {releases?: EcosystemRelease[]}) => {
        const label = data.releases?.find(
          (release) => release.type === 'sdk' && release.packageId === id,
        )?.publishedDateLabel;
        if (active && label) setUpdated(`Updated ${label}`);
      })
      .catch(() => {
        // No updated line.
      });
    return () => {
      active = false;
    };
  }, [id]);

  return {downloads, updated};
}
