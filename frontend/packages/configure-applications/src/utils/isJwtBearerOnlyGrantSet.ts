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

import {OAuth2GrantTypes} from '../models/oauth';

/**
 * Reports whether the JWT bearer grant is the only configured grant type, optionally alongside
 * `refresh_token`. Such a client only redeems assertions (e.g. an ID-JAG) at the token endpoint on
 * behalf of a user and never signs users in itself.
 *
 * @param grantTypes - The OAuth2 grant types currently configured for the client
 * @returns Whether the grant set is JWT bearer only
 *
 * @example
 * ```ts
 * isJwtBearerOnlyGrantSet(['urn:ietf:params:oauth:grant-type:jwt-bearer']); // true
 * isJwtBearerOnlyGrantSet(['urn:ietf:params:oauth:grant-type:jwt-bearer', 'authorization_code']); // false
 * ```
 *
 * @public
 */
export default function isJwtBearerOnlyGrantSet(grantTypes: readonly string[] | undefined): boolean {
  const grants = grantTypes ?? [];

  return (
    grants.includes(OAuth2GrantTypes.JWT_BEARER) &&
    grants.every((grant) => grant === OAuth2GrantTypes.JWT_BEARER || grant === OAuth2GrantTypes.REFRESH_TOKEN)
  );
}
