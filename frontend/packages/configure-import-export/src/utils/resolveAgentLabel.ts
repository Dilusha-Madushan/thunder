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

export interface AgentLike {
  id?: string;
  type?: string;
  attributes?: Record<string, unknown>;
}

export interface AgentTypeLike {
  handle?: string;
  systemAttributes?: {display?: string};
}

const readDisplayValue = (attributes: Record<string, unknown> | undefined, path: string): string | undefined => {
  let current: unknown = attributes;

  for (const part of path.split('.')) {
    if (typeof current !== 'object' || current === null || Array.isArray(current)) return undefined;
    current = (current as Record<string, unknown>)[part];
  }

  if (typeof current === 'string') return current || undefined;
  if (typeof current === 'number' && Number.isFinite(current)) return String(current);

  return undefined;
};

const indexByHandle = (types: AgentTypeLike[]): Map<string, AgentTypeLike> =>
  new Map(types.flatMap((type) => (type.handle ? [[type.handle, type] as const] : [])));

export const getMissingAgentTypeHandles = (agents: AgentLike[], localTypes: AgentTypeLike[]): string[] => {
  const local = indexByHandle(localTypes);

  return [...new Set(agents.flatMap((agent) => (agent.type && !local.has(agent.type) ? [agent.type] : [])))];
};

export const createAgentLabelResolver = (
  localTypes: AgentTypeLike[],
  serverTypes: AgentTypeLike[],
): ((agent: AgentLike) => string | undefined) => {
  const local = indexByHandle(localTypes);
  const server = indexByHandle(serverTypes);

  return (agent) => {
    const type = agent.type ? (local.get(agent.type) ?? server.get(agent.type)) : undefined;
    const path = type?.systemAttributes?.display;
    const value = path ? readDisplayValue(agent.attributes, path) : undefined;

    return value ?? agent.id;
  };
};
