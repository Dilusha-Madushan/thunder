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
 * The paths the agents pages link to. A host app overrides them through `RoutesProvider`.
 */
export interface ManageAgentRoutePaths {
  agents: {
    create: () => string;
    details: (agentId: string) => string;
    list: () => string;
  };
}

export const defaultManageAgentRoutePaths: ManageAgentRoutePaths = {
  agents: {
    create: () => '/agents/new',
    details: (agentId: string) => `/agents/${encodeURIComponent(agentId)}`,
    list: () => '/agents',
  },
};

export default function useManageAgentRoutes(): ManageAgentRoutePaths['agents'] {
  const routes = useRoutes<Partial<ManageAgentRoutePaths>>();

  return routes.agents ?? defaultManageAgentRoutePaths.agents;
}
