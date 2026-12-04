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

import {JSX, createElement} from 'react';
import getEcosystemIcon from '../iconRegistry';

/**
 * Renders an entry's logo by registry name.
 *
 * The component is chosen from data, so it is instantiated with `createElement`
 * rather than bound to a local and used as JSX: a capitalized local assigned
 * during render reads as a freshly declared component type, which would remount
 * the subtree on every render.
 */
export default function EntryIcon({name, size}: {name: string; size: number}): JSX.Element | null {
  const icon = getEcosystemIcon(name);
  return icon ? createElement(icon, {size}) : null;
}
