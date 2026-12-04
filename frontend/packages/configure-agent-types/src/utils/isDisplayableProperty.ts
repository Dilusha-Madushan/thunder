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

import {isContactAttributeType} from '@thunderid/utils';
import type {SchemaPropertyInput} from '../models/property-definition';

/**
 * Whether a schema property can name agents as the display attribute: it has a name, holds a
 * string, email, mobile, number, or enum value, and is not a credential. The API rejects any other
 * property as the display attribute.
 *
 * @param property - The schema property being edited
 * @returns True when the property can be the display attribute
 *
 * @example
 * ```ts
 * const candidates = properties.filter(isDisplayableProperty);
 * ```
 *
 * @public
 */
export default function isDisplayableProperty(property: SchemaPropertyInput): boolean {
  return (
    (property.type === 'string' ||
      isContactAttributeType(property.type) ||
      property.type === 'number' ||
      property.type === 'enum') &&
    !property.credential &&
    property.name.trim().length > 0
  );
}
