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

import {EmbeddedFlowComponentType} from '@thunderid/react';
import type {ComponentType} from 'react';
import AuthFlowSelectAdapter from './AuthFlowSelectAdapter';
import type {ResourceSelectAdapterProps} from './ResourceSelectAdapter';
import UserSelectAdapter from './UserSelectAdapter';
import UserTypeSelectAdapter from './UserTypeSelectAdapter';

/**
 * The adapter for a flow component type that picks a management resource, or `undefined` for any other
 * type. These pickers load with the signed-in user's token, so they belong on signed-in pages.
 */
export default function getResourceSelectAdapter(type: string): ComponentType<ResourceSelectAdapterProps> | undefined {
  switch (type as EmbeddedFlowComponentType) {
    case EmbeddedFlowComponentType.UserSelect:
      return UserSelectAdapter;
    case EmbeddedFlowComponentType.AuthFlowSelect:
      return AuthFlowSelectAdapter;
    case EmbeddedFlowComponentType.UserTypeSelect:
      return UserTypeSelectAdapter;
    default:
      return undefined;
  }
}
