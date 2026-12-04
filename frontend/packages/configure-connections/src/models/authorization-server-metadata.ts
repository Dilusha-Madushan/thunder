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
 * The fields of the runtime's OAuth 2.0 authorization server metadata (RFC 8414,
 * `/.well-known/oauth-authorization-server`) that the console reads to tell which capabilities
 * the runtime serves.
 *
 * @public
 * @remarks
 * The document is served by the runtime the applications call, which can differ from the server
 * the console signs in to. Only the fields the console reads are declared.
 */
export interface AuthorizationServerMetadata {
  /**
   * Grant types the runtime's token endpoint serves. The runtime always sends this field.
   * @example ["authorization_code", "urn:ietf:params:oauth:grant-type:token-exchange"]
   */
  grant_types_supported?: string[];
  /**
   * Authorization grant profiles the runtime accepts. Left out when the runtime accepts none.
   * @example ["urn:ietf:params:oauth:grant-profile:id-jag"]
   */
  authorization_grant_profiles_supported?: string[];
}
