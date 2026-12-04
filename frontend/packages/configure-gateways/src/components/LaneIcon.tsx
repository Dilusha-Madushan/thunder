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

import {
  Bot,
  Building2,
  Cloud,
  LayoutGrid,
  Layers,
  Lock,
  Mail,
  Code2,
  IdCard,
  Palette,
  Phone,
  Shield,
  ShieldCheck,
  User,
  UserCog,
  Users,
  Workflow,
  type LucideProps,
} from '@wso2/oxygen-ui-icons-react';
import type {ComponentType, JSX} from 'react';

/** The icons the explorer's lanes and tiles use, by the names the model gives them. */
const ICONS: Readonly<Record<string, ComponentType<LucideProps>>> = {
  building: Building2,
  userCog: UserCog,
  users: Users,
  user: User,
  shield: Shield,
  bot: Bot,
  app: LayoutGrid,
  cloud: Cloud,
  flow: Workflow,
  layers: Layers,
  palette: Palette,
  github: Code2,
  phone: Phone,
  mail: Mail,
  lock: Lock,
  idCard: IdCard,
  shieldCheck: ShieldCheck,
};

export interface LaneIconProps {
  name: string;
  size?: number;
}

export default function LaneIcon({name, size = 24}: LaneIconProps): JSX.Element | null {
  const Icon: ComponentType<LucideProps> | undefined = ICONS[name];
  return Icon ? <Icon size={size} strokeWidth={1.75} aria-hidden /> : null;
}
