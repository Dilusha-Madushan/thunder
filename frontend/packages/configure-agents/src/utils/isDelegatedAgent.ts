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

import {DELEGATION_GRANTS} from '../constants/delegationGrants';
import type {AgentInboundAuthConfig} from '../models/agent';

/**
 * Whether the grant types include one that lets an agent act on behalf of a user: authorization
 * code, CIBA, Device Code, token exchange or JWT bearer. Delegated mode is on exactly then.
 */
export function hasDelegationGrant(grantTypes?: string[]): boolean {
  return (grantTypes ?? []).some((grant) => DELEGATION_GRANTS.includes(grant));
}

/**
 * Whether an agent acts on behalf of a user. The server does not store the flag, so an
 * update has to send it for the agent to be held to the delegated grant rules.
 */
export default function isDelegatedAgent(inboundAuthConfig?: AgentInboundAuthConfig[]): boolean {
  return hasDelegationGrant(inboundAuthConfig?.find((auth) => auth.type === 'oauth2')?.config?.grantTypes);
}
