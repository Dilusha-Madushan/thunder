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

import {describe, expect, it} from 'vitest';
import type {AgentInboundAuthConfig} from '../../models/agent';
import isDelegatedAgent, {hasDelegationGrant} from '../isDelegatedAgent';

const oauth = (grantTypes?: string[]): AgentInboundAuthConfig[] => [
  {type: 'oauth2', config: {grantTypes} as AgentInboundAuthConfig['config']},
];

describe('isDelegatedAgent', () => {
  it('should be delegated when the agent holds the authorization code grant', () => {
    expect(isDelegatedAgent(oauth(['client_credentials', 'authorization_code']))).toBe(true);
  });

  it('should not be delegated with client credentials only', () => {
    expect(isDelegatedAgent(oauth(['client_credentials']))).toBe(false);
  });

  it('should be delegated with CIBA or token exchange and no authorization code', () => {
    expect(isDelegatedAgent(oauth(['client_credentials', 'urn:openid:params:grant-type:ciba']))).toBe(true);
    expect(isDelegatedAgent(oauth(['client_credentials', 'urn:ietf:params:oauth:grant-type:token-exchange']))).toBe(
      true,
    );
  });

  it('should be delegated with JWT bearer alone, since the assertion it redeems always names a user', () => {
    expect(isDelegatedAgent(oauth(['client_credentials', 'urn:ietf:params:oauth:grant-type:jwt-bearer']))).toBe(true);
  });

  it('should not be delegated with refresh token alone, which needs a grant to refresh', () => {
    expect(isDelegatedAgent(oauth(['client_credentials', 'refresh_token']))).toBe(false);
  });

  it('should not be delegated without grant types, an OAuth config or any inbound config', () => {
    expect(isDelegatedAgent(oauth())).toBe(false);
    expect(isDelegatedAgent([{type: 'oauth2'}])).toBe(false);
    expect(isDelegatedAgent([])).toBe(false);
    expect(isDelegatedAgent(undefined)).toBe(false);
  });
});

describe('hasDelegationGrant', () => {
  it('should match the grants the server treats as delegation', () => {
    expect(hasDelegationGrant(['authorization_code'])).toBe(true);
    expect(hasDelegationGrant(['urn:openid:params:grant-type:ciba'])).toBe(true);
    expect(hasDelegationGrant(['urn:ietf:params:oauth:grant-type:token-exchange'])).toBe(true);
    expect(hasDelegationGrant(['urn:ietf:params:oauth:grant-type:jwt-bearer'])).toBe(true);
    expect(hasDelegationGrant(['client_credentials', 'refresh_token'])).toBe(false);
    expect(hasDelegationGrant([])).toBe(false);
    expect(hasDelegationGrant(undefined)).toBe(false);
  });
});
