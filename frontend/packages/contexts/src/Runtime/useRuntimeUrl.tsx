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

import {useContext} from 'react';
import RuntimeContext from './RuntimeContext';
import useConfig from '../Config/useConfig';

/**
 * React hook returning the base URL to build an application's runtime endpoints from: the
 * OAuth2/OIDC endpoints, the flow execution and metadata endpoints, and the passkey
 * registration endpoints.
 *
 * Use it for URLs the console displays for someone to copy into their own application. Calls
 * the console itself makes against the management API keep using `getServerUrl`, which is the
 * deployment the console is configured against.
 *
 * Falls back to `getServerUrl()` when no runtime URL has been supplied, so a deployment that
 * serves both the console and the runtime needs no provider at all.
 *
 * @returns The runtime base URL, without a trailing slash
 *
 * @example
 * ```tsx
 * const runtimeUrl = useRuntimeUrl();
 * const tokenEndpoint = `${runtimeUrl}/oauth2/token`;
 * ```
 *
 * @public
 */
export default function useRuntimeUrl(): string {
  const runtime = useContext(RuntimeContext);
  const {getServerUrl} = useConfig();

  return runtime?.runtimeUrl ?? getServerUrl();
}
