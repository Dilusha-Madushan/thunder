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

import {OAuth2GrantTypes} from '@thunderid/configure-applications';

/**
 * The grant types that let an agent act on behalf of a user. An agent holding any of them is
 * delegated, the same rule the server applies when it checks an agent's grants. The JWT bearer
 * grant counts because the assertion an agent redeems with it (an ID-JAG) always names a user.
 */
export const DELEGATION_GRANTS: string[] = [
  OAuth2GrantTypes.AUTHORIZATION_CODE,
  OAuth2GrantTypes.CIBA,
  OAuth2GrantTypes.DEVICE_CODE,
  OAuth2GrantTypes.TOKEN_EXCHANGE,
  OAuth2GrantTypes.JWT_BEARER,
];

/** The grant types turning Delegated mode on gives the agent, as the server does when none are asked for. */
export const DEFAULT_DELEGATED_GRANTS: string[] = [OAuth2GrantTypes.AUTHORIZATION_CODE, OAuth2GrantTypes.REFRESH_TOKEN];

/**
 * Every grant type that only makes sense once the agent can act on behalf of a user. They stay
 * visible in grant-type pickers but are locked (unselectable) until Delegated mode is turned on.
 */
export const DELEGATED_ONLY_GRANTS: string[] = [
  OAuth2GrantTypes.AUTHORIZATION_CODE,
  OAuth2GrantTypes.CIBA,
  OAuth2GrantTypes.DEVICE_CODE,
  OAuth2GrantTypes.REFRESH_TOKEN,
  OAuth2GrantTypes.TOKEN_EXCHANGE,
  OAuth2GrantTypes.JWT_BEARER,
];
