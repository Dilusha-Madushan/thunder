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

import type {PropertyDefinition, UserTypeDefinition} from '../types/user-types';

/**
 * A single assignable attribute flattened out of a user type schema.
 */
export interface FlattenedAttribute {
  /** Attribute name, dot-notated for attributes nested inside an object property. */
  attribute: string;
  /** Whether the attribute is a credential (password and similar). */
  credential: boolean;
  /** Whether each user of the type must have a distinct value for the attribute. */
  unique: boolean;
}

/** Credentials only exist on string and number properties; read the flag off the union safely. */
function isCredential(definition: PropertyDefinition): boolean {
  return 'credential' in definition && Boolean(definition.credential);
}

/**
 * Flatten a user type schema into a list of assignable attribute names, using dot notation for
 * attributes nested inside object properties. Array properties are skipped because they are not
 * individually assignable. Credential attributes are tagged rather than dropped, so callers can
 * either include or exclude them.
 *
 * @param schema - The user type schema to flatten.
 * @param prefix - Dot-notation prefix applied while recursing into nested objects.
 * @returns The flattened attributes.
 */
export default function flattenSchemaAttributes(
  schema: UserTypeDefinition | undefined,
  prefix = '',
): FlattenedAttribute[] {
  if (!schema) {
    return [];
  }

  const attributes: FlattenedAttribute[] = [];

  for (const [key, definition] of Object.entries(schema)) {
    const fullKey = `${prefix}${key}`;

    if (definition.type === 'object' && definition.properties) {
      attributes.push(...flattenSchemaAttributes(definition.properties, `${fullKey}.`));
    } else if (definition.type !== 'array') {
      attributes.push({attribute: fullKey, credential: isCredential(definition), unique: Boolean(definition.unique)});
    }
  }

  return attributes;
}
