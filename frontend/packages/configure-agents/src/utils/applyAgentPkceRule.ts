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

import {OAuth2GrantTypes, type OAuth2Config} from '@thunderid/configure-applications';

/**
 * Applies the agent PKCE rule to a set of OAuth2 config updates. For agents, PKCE is fully derived
 * from the authorization code grant rather than set by hand, so an update that leaves the agent
 * holding that grant always requires PKCE. Updates that do not change the grant types are returned
 * unchanged.
 *
 * @param updates - The OAuth2 config updates, usually from `applyGrantTypesChange`
 * @returns The same updates, with `pkceRequired` set when the next grant types hold authorization code
 */
export default function applyAgentPkceRule(updates: Partial<OAuth2Config>): Partial<OAuth2Config> {
  if (!updates.grantTypes?.includes(OAuth2GrantTypes.AUTHORIZATION_CODE)) return updates;
  return {...updates, pkceRequired: true};
}
