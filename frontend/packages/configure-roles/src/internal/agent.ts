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

// TEMPORARY: mirrors the two response shapes AddAssignmentDialog needs from
// apps/console/src/features/agents/models/agent.ts. The agents feature hasn't been extracted
// into @thunderid/configure-agents yet; once it is, this file should be deleted and
// AddAssignmentDialog should import from that package instead.

/** The kind of a personal agent, which acts only for its owner and cannot hold roles or groups. */
export const PERSONAL_AGENT_KIND = 'personal-assistant';

export interface BasicAgent {
  id: string;
  ouId: string;
  ouHandle?: string;
  type: string;
  description?: string;
  logoUrl?: string;
  clientId?: string;
  display?: string;
  isReadOnly?: boolean;
  kind?: string;
}

export interface AgentListResponse {
  totalResults: number;
  startIndex: number;
  count: number;
  agents: BasicAgent[];
}
