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

import {useConfig} from '@thunderid/contexts';
import {useEffect, useState} from 'react';
import {isValidStylesheetUrl} from '../utils/cssSanitizer';

/** Injects a `<link rel="stylesheet">` for a font-import URL into a document's head when it's a
 *  valid http(s) URL, removing it on cleanup or when the URL changes/clears. Shared by
 *  `FontImporter` and other places (e.g. a live preview) that need the same font loaded outside
 *  the document `FontImporter` targets. Returns a tick that increments on each load. */
export default function useFontStylesheetLink(importURL: string | undefined, targetDocument?: Document): number {
  const {config} = useConfig();
  const idPrefix = config.brand.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const linkId = `${idPrefix}-font-import`;

  const [loadedTick, setLoadedTick] = useState(0);

  useEffect(() => {
    const doc = targetDocument ?? document;
    doc.getElementById(linkId)?.remove();

    if (!importURL || !isValidStylesheetUrl(importURL)) {
      return undefined;
    }

    const link = doc.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = importURL;
    link.addEventListener('load', () => setLoadedTick((n) => n + 1));
    doc.head.appendChild(link);

    return () => {
      doc.getElementById(linkId)?.remove();
    };
  }, [importURL, linkId, targetDocument]);

  return loadedTick;
}
