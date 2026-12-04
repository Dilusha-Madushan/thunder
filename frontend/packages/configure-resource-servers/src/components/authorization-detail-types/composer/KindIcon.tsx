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

import {Banknote, Braces, Calendar, CalendarClock, Hash, List, ToggleLeft, Type} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import type {PaletteItem} from '../../../utils/schema-composer';

const ICONS = {
  string: Type,
  number: Hash,
  date: Calendar,
  dateTime: CalendarClock,
  boolean: ToggleLeft,
  array: List,
  object: Braces,
  money: Banknote,
} as const;

export interface KindIconProps {
  kind: PaletteItem;
  size?: number;
}

/** The icon of a field kind, as the palette and the field tree show it. */
export default function KindIcon({kind, size = 16}: KindIconProps): JSX.Element {
  const Icon = ICONS[kind];
  return <Icon size={size} aria-hidden />;
}
