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

import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import formatRelativeTime from '../utils/formatRelativeTime';

/**
 * Returns a function that says when an agent's lifespan ends relative to now, "Expires in 3 months"
 * or "Expired 13 days ago". It returns undefined for an agent that does not expire, or an end that does
 * not parse.
 */
export default function useLifespanEndText(): (validUntil?: string | null, now?: Date) => string | undefined {
  const {t, i18n} = useTranslation();
  // The relative phrase follows the Console's language; without one, the browser's.
  const language: string | undefined = i18n?.language;

  return useCallback(
    (validUntil?: string | null, now: Date = new Date()): string | undefined => {
      if (!validUntil) return undefined;
      const end = new Date(validUntil);
      if (Number.isNaN(end.getTime())) return undefined;
      const relative = formatRelativeTime(end, now, language);

      return end.getTime() > now.getTime()
        ? t('agents:lifespan.expiresIn', 'Expires {{relative}}', {relative})
        : t('agents:lifespan.expiredAgo', 'Expired {{relative}}', {relative});
    },
    [language, t],
  );
}
