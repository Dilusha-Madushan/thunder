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

import useRuntimeUrl from './useRuntimeUrl';
import useConfig from '../Config/useConfig';

/**
 * React hook returning the OAuth redirect URI of the login gate, which a connection registers
 * with its external identity provider.
 *
 * The provider sends the user back to the gate of the deployment that runs the sign-in flow, so
 * without a `gate_client` configuration the URL is built from the runtime URL rather than the
 * server URL: a console managing a separate runtime would otherwise give its own address.
 *
 * @returns The gate callback URL (e.g., "https://gateway.example.com/gate/callback")
 *
 * @public
 */
export default function useGateCallbackUrl(): string {
  const {config} = useConfig();
  const runtimeUrl = useRuntimeUrl();
  const gate = config.gate_client;

  let base: string = runtimeUrl;
  if (gate?.public_url) {
    base = gate.public_url;
  } else if (gate?.hostname) {
    const scheme: string = gate.scheme ?? 'https';
    base = gate.port !== undefined ? `${scheme}://${gate.hostname}:${gate.port}` : `${scheme}://${gate.hostname}`;
  }

  return `${base.replace(/\/+$/, '')}/gate/callback`;
}
