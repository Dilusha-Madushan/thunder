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

import {EMAIL_REGEX} from './emailRegex';

/**
 * Default regex patterns for contact attribute types.
 * Keep in sync with `backend/internal/entitytype/model/string.go`.
 */
export const CONTACT_ATTRIBUTE_REGEX = {
  email: EMAIL_REGEX.source,
  mobile: '^\\+[1-9]\\d{1,14}$',
} as const;

export type ContactAttributeType = keyof typeof CONTACT_ATTRIBUTE_REGEX;

export const CONTACT_ATTRIBUTE_TYPES = Object.keys(CONTACT_ATTRIBUTE_REGEX) as ContactAttributeType[];

/** Whether the attribute type is a contact type (`email` or `mobile`). */
export function isContactAttributeType(type: unknown): type is ContactAttributeType {
  return CONTACT_ATTRIBUTE_TYPES.some((contactType) => contactType === type);
}

/** Contact types that have a named attribute without a regex. */
export function getContactTypesMissingRegex(
  properties: {name: string; type: unknown; regex: string}[],
): ContactAttributeType[] {
  return CONTACT_ATTRIBUTE_TYPES.filter((type) =>
    properties.some((property) => property.name.trim() && property.type === type && !property.regex.trim()),
  );
}

/** The saved regex, or the default regex of a contact attribute type when none is saved. */
export function resolveAttributeRegex(type: unknown, regex?: string): string {
  if (regex) return regex;
  return isContactAttributeType(type) ? CONTACT_ATTRIBUTE_REGEX[type] : '';
}
