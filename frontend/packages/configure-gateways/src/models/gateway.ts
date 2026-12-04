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
 * A registered gateway. Reads never carry the key.
 *
 * @public
 */
export interface Gateway {
  id: string;
  name: string;
  baseUrl: string;
  caCertificate?: string;
  /** The default gateway, whose base URL the console shows for runtime endpoints. At most one is. */
  isDefault?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * The response to a registration: the gateway and the key it holds, returned only this once.
 *
 * @public
 */
export interface GatewayRegistration extends Gateway {
  key: string;
}

/**
 * @public
 */
export interface RegisterGatewayRequest {
  name: string;
  baseUrl: string;
  key?: string;
  caCertificate?: string;
  /** Makes this the default gateway, taking that over from the one that is. */
  isDefault?: boolean;
}

/**
 * Every field is optional; what is omitted keeps its value. A key rotates the credential.
 *
 * @public
 */
export interface UpdateGatewayRequest {
  name?: string;
  baseUrl?: string;
  caCertificate?: string;
  key?: string;
}
