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

import {compareAttributes, isHiddenOnCreate} from './attributeDisplay';

/**
 * Orders the attributes of a user type or agent type schema, as `compareAttributes` does.
 *
 * @param schema - The entity type schema
 * @param options - Set `onCreate` to leave out the optional attributes hidden on create
 * @returns The attributes in order, each with its definition
 *
 * @public
 */
export default function orderAttributes<T extends object>(
  schema: Record<string, T>,
  {onCreate = false}: {onCreate?: boolean} = {},
): [string, T][] {
  return Object.entries(schema)
    .filter(([, definition]) => !onCreate || !isHiddenOnCreate(definition))
    .sort(([nameA, a], [nameB, b]) => compareAttributes(nameA, a, nameB, b));
}
