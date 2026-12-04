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

// API Hooks
export {default as useCreateAgent} from './api/useCreateAgent';
export {default as useDeleteAgent} from './api/useDeleteAgent';
export {default as useGetAgent} from './api/useGetAgent';
export {default as useGetAgentGroups} from './api/useGetAgentGroups';
export type {UseGetAgentGroupsParams} from './api/useGetAgentGroups';
export {default as useGetAgentRoles} from './api/useGetAgentRoles';
export type {UseGetAgentRolesParams} from './api/useGetAgentRoles';
export {default as useGetAgents} from './api/useGetAgents';
export type {UseGetAgentsParams} from './api/useGetAgents';
export {default as useRegenerateAgentSecret} from './api/useRegenerateAgentSecret';
export type {RegenerateAgentSecretResult, RegenerateAgentSecretVariables} from './api/useRegenerateAgentSecret';
export {default as useUpdateAgent} from './api/useUpdateAgent';

// Models & Types
export type {
  Agent,
  AgentGroup,
  AgentGroupListResponse,
  AgentInboundAuthConfig,
  AgentListResponse,
  AgentLoginConsentConfig,
  AgentRoleListResponse,
  BasicAgent,
  CreateAgentRequest,
  OAuthAgentConfig,
  UpdateAgentRequest,
} from './models/agent';

// Constants
export {default as AgentConstants} from './constants/agent-constants';
export {default as AgentQueryKeys} from './constants/agent-query-keys';

// Pages
export {default as AgentEditPage} from './pages/AgentEditPage';
// AgentOnboardPage picks by administration mode: a form when creation runs natively, and the
// onboarding flow otherwise.
export {default as AgentOnboardPage} from './pages/AgentAddRoute';
export {default as AgentOnboardFlowPage, type AgentOnboardPageProps} from './pages/AgentOnboardPage';
export {default as AgentAddFormPage} from './pages/AgentAddFormPage';
export {default as AgentsListPage} from './pages/AgentsListPage';

// Routes
export {default as useAgentRoutes, defaultAgentRoutePaths} from './hooks/useAgentRoutes';
export type {AgentRoutePaths} from './hooks/useAgentRoutes';
