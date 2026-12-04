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

import {useMemo, type JSX, type PropsWithChildren} from 'react';
import RuntimeContext, {type RuntimeContextType} from './RuntimeContext';

/**
 * Props for the RuntimeProvider component.
 *
 * @public
 */
export interface RuntimeProviderProps extends PropsWithChildren {
  /**
   * Base URL an application's own traffic reaches. Leave it unset while the host application is
   * still resolving it, or when the deployment serving the console is also the one serving the
   * runtime: descendants then fall back to the server URL.
   */
  url?: string;
}

/**
 * React context provider that tells feature packages where an application's runtime endpoints
 * live, when that is not the deployment the console itself talks to.
 *
 * A console serving a separate runtime shows OAuth2/OIDC, flow and passkey URLs that a
 * developer is meant to copy into their own application, so those URLs have to name the
 * deployment that will answer them. Resolving which one that is belongs to the host
 * application: packages only read the answer through `useRuntimeUrl`.
 *
 * @example
 * ```tsx
 * <RuntimeProvider url={gateway?.baseUrl}>
 *   <Routes />
 * </RuntimeProvider>
 * ```
 *
 * @public
 */
export default function RuntimeProvider({url = undefined, children}: RuntimeProviderProps): JSX.Element {
  // An unset or empty URL leaves the context undefined rather than holding an empty string, so
  // `useRuntimeUrl` falls back instead of building endpoint URLs with no origin.
  const value: RuntimeContextType | undefined = useMemo(
    () => (url ? {runtimeUrl: url.replace(/\/+$/, '')} : undefined),
    [url],
  );

  return <RuntimeContext.Provider value={value}>{children}</RuntimeContext.Provider>;
}
