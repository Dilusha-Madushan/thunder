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

import {useProjectScope} from '@thunderid/configure-projects';
import {AdministrationModes, useAdministrationOperation} from '@thunderid/contexts';
import {type JSX} from 'react';
import {Navigate} from 'react-router';
import AgentAddFormPage from './AgentAddFormPage';
import AgentOnboardFlowPage from './AgentOnboardPage';
import useAgentRoutes from '../hooks/useAgentRoutes';

/**
 * Props for the {@link AgentAddRoute} component.
 */
export interface AgentAddRouteProps {
  /**
   * Whether an agent is created in a project only. When set, the page returns to the list outside a selected
   * project, since an agent created there would be refused.
   */
  createInProjectsOnly?: boolean;
}

/**
 * Chooses how an agent is added, by how the `agents` `create` operation runs.
 *
 * Native creation is a plain write, so it gets a form that posts to the agents API. Otherwise the
 * configured agent onboarding flow runs, and its provisioning node creates the agent.
 */
export default function AgentAddRoute({createInProjectsOnly = false}: AgentAddRouteProps): JSX.Element {
  const mode = useAdministrationOperation('agents', 'create');
  const {projectId} = useProjectScope();
  const routes = useAgentRoutes();

  if (createInProjectsOnly && !projectId) {
    return <Navigate to={routes.agents.list()} replace />;
  }

  return mode === AdministrationModes.NATIVE ? <AgentAddFormPage /> : <AgentOnboardFlowPage />;
}
