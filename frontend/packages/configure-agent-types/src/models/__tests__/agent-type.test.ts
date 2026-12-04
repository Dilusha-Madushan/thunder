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

import {describe, it, expect} from 'vitest';
import type {AgentTypeListItem, ApiAgentType, SystemAttributes} from '../agent-type';

describe('agent-type types', () => {
  it('accepts SystemAttributes shape', () => {
    const sys: SystemAttributes = {display: 'username'};
    expect(sys.display).toBe('username');
  });

  it('accepts ApiAgentType shape', () => {
    const t: ApiAgentType = {
      id: 'a1',
      handle: 'default',
      displayName: 'Default',
      ouId: 'ou1',
      schema: {foo: {type: 'string'}},
    };
    expect(t.handle).toBe('default');
    expect(t.displayName).toBe('Default');
  });

  it('accepts ApiAgentType with optional ouHandle and systemAttributes', () => {
    const t: ApiAgentType = {
      id: 'a1',
      handle: 'default',
      displayName: 'Default',
      ouId: 'ou1',
      ouHandle: 'default',
      systemAttributes: {display: 'username'},
      schema: {},
    };
    expect(t.ouHandle).toBe('default');
    expect(t.systemAttributes?.display).toBe('username');
  });

  it('accepts AgentTypeListItem shape', () => {
    const item: AgentTypeListItem = {
      id: 'a1',
      handle: 'default',
      displayName: 'Default',
      ouId: 'ou1',
    };
    expect(item.id).toBe('a1');
  });
});
