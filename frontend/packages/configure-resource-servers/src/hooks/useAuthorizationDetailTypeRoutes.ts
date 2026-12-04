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

/**
 * Authorization detail type route paths this package needs from the host application.
 *
 * The host supplies these via `@thunderid/contexts`'s `RoutesProvider`. When absent (e.g. this
 * package rendered standalone in Storybook or a unit test), `useAuthorizationDetailTypeRoutes`
 * falls back to `defaultAuthorizationDetailTypeRoutePaths` below.
 *
 * @public
 */
export interface AuthorizationDetailTypeRoutePaths {
  authorizationDetailTypes: {
    list: () => string;
    detail: (id: string) => string;
    create: () => string;
  };
}

/**
 * Default authorization detail type paths, used when no host-supplied override is present.
 *
 * @public
 */
export const defaultAuthorizationDetailTypeRoutePaths: AuthorizationDetailTypeRoutePaths = {
  authorizationDetailTypes: {
    list: () => '/authorization-detail-types',
    detail: (id) => `/authorization-detail-types/${id}`,
    create: () => '/authorization-detail-types/create',
  },
};

/**
 * Resolves the authorization detail type route paths, preferring the host application's
 * configuration (supplied via `RoutesProvider`) and falling back to this package's own defaults.
 *
 * @public
 */
export default function useAuthorizationDetailTypeRoutes(): AuthorizationDetailTypeRoutePaths['authorizationDetailTypes'] {
  const routes = useRoutes<Partial<AuthorizationDetailTypeRoutePaths>>();
  return routes.authorizationDetailTypes ?? defaultAuthorizationDetailTypeRoutePaths.authorizationDetailTypes;
}
