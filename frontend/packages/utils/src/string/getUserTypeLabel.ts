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

/**
 * Returns the label to show for a user or agent type handle.
 *
 * The label is the display name. Display names are not unique, so when another type shares the display name, the
 * handle is appended to tell them apart. Falls back to the handle when the type is not in the list.
 *
 * @example
 * getUserTypeLabel([{handle: 'customer', displayName: 'Customer'}], 'customer') // => 'Customer'
 * getUserTypeLabel(
 *   [{handle: 'customer', displayName: 'Customer'}, {handle: 'retail-customer', displayName: 'Customer'}],
 *   'customer',
 * ) // => 'Customer (customer)'
 *
 * @param types - The available types.
 * @param handle - The handle of the type to label.
 * @returns The label for the type.
 */
export default function getUserTypeLabel(
  types: readonly {handle: string; displayName: string}[],
  handle: string,
): string {
  const type = types.find((item) => item.handle === handle);
  if (!type) {
    return handle;
  }

  const isDuplicate = types.some((item) => item.handle !== handle && item.displayName === type.displayName);
  return isDuplicate ? `${type.displayName} (${handle})` : type.displayName;
}
