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

import {Context, createContext} from 'react';

/**
 * Runtime context interface that carries the base URL of the deployment serving the
 * runtime endpoints (OAuth2/OIDC, flow execution, passkey registration).
 *
 * @public
 */
export interface RuntimeContextType {
  /**
   * Base URL an application's own traffic reaches, without a trailing slash.
   * @example "https://gateway.example.com:8090"
   */
  runtimeUrl: string;
}

/**
 * React context holding the runtime base URL for the component tree beneath it.
 *
 * The value is undefined when no `RuntimeProvider` is present and when the host application
 * has not resolved a runtime URL yet, which is why `useRuntimeUrl` falls back to the server
 * URL rather than reading this context directly.
 *
 * @public
 */
const RuntimeContext: Context<RuntimeContextType | undefined> = createContext<RuntimeContextType | undefined>(
  undefined,
);

export default RuntimeContext;
