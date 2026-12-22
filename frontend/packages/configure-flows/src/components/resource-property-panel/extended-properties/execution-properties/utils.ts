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

import type {IdMultiSelectOption} from '@thunderid/components';
import type {NotificationTemplateSummary} from '../../../../models/notification-templates';

/**
 * Builds the template handle options for a picker, keeping the current value in the list even
 * when the server did not return it, so a flow authored elsewhere is not silently blanked.
 *
 * @param templates - The templates returned for the channel (may be undefined while loading).
 * @param currentValue - The handle currently stored on the executor.
 * @returns The handles to offer.
 */
export const buildTemplateOptions = (
  templates: NotificationTemplateSummary[] | undefined,
  currentValue: string,
): string[] => {
  const handles: string[] = (templates ?? []).map((template) => template.handle);

  return currentValue && !handles.includes(currentValue) ? [...handles, currentValue] : handles;
};

/**
 * Maps each template handle to its display name, for resolving picker option labels.
 *
 * @param templates - The templates returned for the channel (may be undefined while loading).
 * @returns A handle to display name lookup.
 */
export const buildTemplateLabels = (templates: NotificationTemplateSummary[] | undefined): Record<string, string> => {
  const labels: Record<string, string> = {};

  (templates ?? []).forEach((template) => {
    labels[template.handle] = template.displayName;
  });

  return labels;
};

/**
 * Parses a comma-separated string into a trimmed, non-empty string array.
 */
export const parseCommaSeparated = (value: string): string[] =>
  value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

/**
 * Coerces a raw field value into a whole number within the given bounds.
 *
 * Intended as a {@link DraftTextField} `normalize` callback, so it runs once the user is
 * done editing rather than per keystroke — a field that clamps mid-typing fights anyone
 * entering a value digit by digit.
 *
 * @param raw - The raw field text.
 * @param min - Lower bound, and the value an empty field falls back to.
 * @param max - Upper bound, if the property has one.
 * @returns The clamped value as text, or `null` when the input is not a number.
 */
export const clampToInteger = (raw: string, min: number, max?: number): string | null => {
  if (raw.trim() === '') {
    return String(min);
  }

  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  const floored = Math.max(min, Math.floor(parsed));

  return String(max === undefined ? floored : Math.min(max, floored));
};

/**
 * Turns groups or roles into picker options. Names are unique only within an organization unit, so a name that more than
 * one resource has is shown with the handle of its organization unit to tell them apart.
 *
 * @param resources - The groups or roles to offer.
 * @returns The options, stored by ID and shown by name.
 */
export const toOptions = (resources: {id: string; name: string; ouHandle?: string}[] = []): IdMultiSelectOption[] => {
  const nameCounts = new Map<string, number>();
  resources.forEach(({name}) => nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1));

  return resources.map(({id, name, ouHandle}) => ({
    id,
    name: (nameCounts.get(name) ?? 0) > 1 && ouHandle ? `${name} (${ouHandle})` : name,
  }));
};
