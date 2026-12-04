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

import isDisplayableProperty from './isDisplayableProperty';
import type {SchemaPropertyInput} from '../models/property-definition';

/**
 * Whether a display attribute still points at a property the API accepts, given the schema
 * properties about to be saved. A top-level name must match a displayable property. A nested
 * path such as `address.city` is kept while its top-level object property exists, since this
 * editor does not change nested properties.
 *
 * @param displayAttribute - The display attribute the agent type currently has
 * @param properties - The schema properties about to be saved
 * @returns True when the display attribute can be sent with the schema
 *
 * @example
 * ```ts
 * const keepDisplay = isDisplayAttributeAvailable('name', properties);
 * ```
 *
 * @public
 */
export default function isDisplayAttributeAvailable(
  displayAttribute: string,
  properties: SchemaPropertyInput[],
): boolean {
  const [root, ...nested] = displayAttribute.split('.');

  if (nested.length > 0) {
    return properties.some((property) => property.type === 'object' && property.name.trim() === root);
  }

  return properties.some((property) => isDisplayableProperty(property) && property.name.trim() === root);
}
