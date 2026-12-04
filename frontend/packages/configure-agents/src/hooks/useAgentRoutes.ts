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
 * Route paths this package needs from the host application, including the group and role
 * destinations the agent pages link to.
 *
 * The host supplies these via `@thunderid/contexts`'s `RoutesProvider`. When absent (e.g. this
 * package rendered standalone in a unit test), `useAgentRoutes` falls back to
 * `defaultAgentRoutePaths` below.
 *
 * @public
 */
export interface AgentRoutePaths {
  agents: {
    list: () => string;
    detail: (id: string) => string;
    create: () => string;
  };
  groups: {
    list: () => string;
  };
  roles: {
    list: () => string;
  };
}

/**
 * Default agent paths, used when no host-supplied override is present.
 *
 * @public
 */
export const defaultAgentRoutePaths: AgentRoutePaths = {
  agents: {
    list: () => '/agents',
    detail: (id) => `/agents/${id}`,
    create: () => '/agents/create',
  },
  groups: {
    list: () => '/groups',
  },
  roles: {
    list: () => '/roles',
  },
};

/**
 * Resolves the agent route paths, preferring the host application's configuration (supplied via
 * `RoutesProvider`) and falling back to this package's own defaults.
 *
 * @public
 */
export default function useAgentRoutes(): AgentRoutePaths {
  const {agents, groups, roles} = useRoutes<Partial<AgentRoutePaths>>();
  return useMemo(
    () => ({
      agents: agents ?? defaultAgentRoutePaths.agents,
      groups: groups ?? defaultAgentRoutePaths.groups,
      roles: roles ?? defaultAgentRoutePaths.roles,
    }),
    [agents, groups, roles],
  );
}
