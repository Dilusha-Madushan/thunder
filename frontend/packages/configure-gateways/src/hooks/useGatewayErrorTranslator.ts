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

import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Returns a translate function for `getErrorMessage` and `QueryErrorNotice` that resolves bare
 * keys against the `gateways` namespace and forwards explicit `ns:` prefixes unchanged, so a
 * backend code maps to `gateways:errors.<CODE>` first and `common:errors.<CODE>` after.
 */
export default function useGatewayErrorTranslator(): (key: string, options?: Record<string, unknown>) => string {
  const {t} = useTranslation();

  return useCallback(
    (key: string, options?: Record<string, unknown>): string => t(key.includes(':') ? key : `gateways:${key}`, options),
    [t],
  );
}
