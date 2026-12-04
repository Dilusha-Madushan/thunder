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

import {useCapabilitiesContext} from '@thunderid/contexts';
import type {ValueKind} from '../models/deploy';

const RESOURCES: Record<ValueKind, string> = {variable: 'gatewayvariable', secret: 'gatewaysecret'};

export interface GatewayValueAccess {
  /** Whether the admin may perform `action` on a gateway's values of `kind`. */
  canValue: (kind: ValueKind, action?: string) => boolean;
  /** Whether the admin may view both the variables and the secrets. */
  canViewValues: boolean;
  /** Whether the admin may set both the variables and the secrets. */
  canSetValues: boolean;
}

/** What the admin may do with a gateway's variables and secrets, the one place naming their resources. */
export default function useGatewayValueAccess(): GatewayValueAccess {
  const {can} = useCapabilitiesContext();
  const canValue = (kind: ValueKind, action?: string): boolean => can(RESOURCES[kind], action);
  const canBoth = (action?: string): boolean => canValue('variable', action) && canValue('secret', action);

  return {canValue, canViewValues: canBoth(), canSetValues: canBoth('update')};
}
