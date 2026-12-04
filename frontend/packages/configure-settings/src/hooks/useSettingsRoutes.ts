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

import {useRoutes} from '@thunderid/contexts';
import {useMemo} from 'react';

/**
 * Route paths this package needs from the host application: the flow pages the Account security
 * tab links to.
 *
 * The host supplies these via `@thunderid/contexts`'s `RoutesProvider`. When absent (e.g. this
 * package rendered standalone in a unit test), `useSettingsRoutes` falls back to
 * `defaultSettingsRoutePaths` below.
 *
 * @public
 */
export interface SettingsRoutePaths {
  flows: {
    list: () => string;
    detail: (flowId: string) => string;
  };
}

/**
 * Default settings paths, used when no host-supplied override is present.
 *
 * @public
 */
export const defaultSettingsRoutePaths: SettingsRoutePaths = {
  flows: {
    list: () => '/flows',
    detail: (flowId) => `/flows/${flowId}`,
  },
};

/**
 * Resolves the settings route paths, preferring the host application's configuration (supplied via
 * `RoutesProvider`) and falling back to this package's own defaults.
 *
 * @public
 */
export default function useSettingsRoutes(): SettingsRoutePaths {
  const {flows} = useRoutes<Partial<SettingsRoutePaths>>();
  return useMemo(
    () => ({
      flows: flows ?? defaultSettingsRoutePaths.flows,
    }),
    [flows],
  );
}
