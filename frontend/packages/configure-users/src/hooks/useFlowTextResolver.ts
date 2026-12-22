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

import {resolveFlowTemplateLiterals, useThunderID} from '@thunderid/react';
import {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Resolves `{{ t(...) }}` and `{{ meta(...) }}` literals carried by flow-rendered components.
 *
 * Flow labels are authored server side, so the Console cannot ship default values for them.
 * They are resolved against the Console's own i18next instance, which already loads every
 * namespace from `GET /i18n/languages/{language}/translations/resolve` on start up. That keeps
 * these labels working regardless of whether the SDK's `GET /flow/meta` bootstrap call ran.
 *
 * Parsing stays with the SDK resolver so both literal forms, and any added later, behave the
 * same here as they do in the sign-in gate. Only the translation lookup differs: the SDK emits
 * dot-separated keys (`onboarding.forms.x`), while i18next is configured with
 * `keySeparator: false` and expects the namespace to be colon separated (`onboarding:forms.x`).
 */
export default function useFlowTextResolver(): (text?: string) => string | undefined {
  const {meta} = useThunderID();
  const {t, i18n} = useTranslation();
  // Translations loaded after the first render, such as a gateway's own, change what a label resolves to, so they
  // resolve it again.
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    const onAdded = (): void => setLoaded((count: number) => count + 1);
    i18n.on('added', onAdded);
    return () => {
      i18n.off('added', onAdded);
    };
  }, [i18n]);

  return useCallback(
    (text?: string): string | undefined =>
      text
        ? resolveFlowTemplateLiterals(text, {
            meta,
            t: (key: string): string => t(key.replace('.', ':')),
          })
        : undefined,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [meta, t, loaded],
  );
}
