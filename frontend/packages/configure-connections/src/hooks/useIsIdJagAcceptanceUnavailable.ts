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

import useAuthorizationServerMetadata from '../api/useAuthorizationServerMetadata';
import ConnectionConstants from '../constants/connection-constants';

/**
 * Whether the runtime is known not to accept identity assertions (ID-JAG), read from its
 * authorization server metadata: the runtime lists the ID-JAG grant profile in
 * `authorization_grant_profiles_supported` only while it accepts them, and leaves the field out
 * when it lists no profile.
 *
 * Returns false while the metadata is loading, after it fails to load, and when it carries no
 * `grant_types_supported` (which the runtime always sends), so nothing is blocked on missing
 * information.
 *
 * @returns True when the metadata has loaded and does not list the ID-JAG grant profile
 *
 * @example
 * ```tsx
 * const isAcceptanceUnavailable = useIsIdJagAcceptanceUnavailable();
 * <Switch disabled={isAcceptanceUnavailable && !idJagEnabled} />
 * ```
 *
 * @public
 */
export default function useIsIdJagAcceptanceUnavailable(): boolean {
  const {data: serverMetadata} = useAuthorizationServerMetadata();

  if (!Array.isArray(serverMetadata?.grant_types_supported)) return false;

  return !(serverMetadata.authorization_grant_profiles_supported ?? []).includes(
    ConnectionConstants.ID_JAG_GRANT_PROFILE,
  );
}
