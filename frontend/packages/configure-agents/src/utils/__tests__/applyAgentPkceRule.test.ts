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
import applyAgentPkceRule from '../applyAgentPkceRule';

describe('applyAgentPkceRule', () => {
  it('should require PKCE when the next grant types hold authorization code', () => {
    expect(applyAgentPkceRule({grantTypes: ['client_credentials', 'authorization_code']})).toEqual({
      grantTypes: ['client_credentials', 'authorization_code'],
      pkceRequired: true,
    });
  });

  it('should override a PKCE value that the grant change turned off', () => {
    expect(applyAgentPkceRule({grantTypes: ['authorization_code'], pkceRequired: false}).pkceRequired).toBe(true);
  });

  it('should leave the updates unchanged when authorization code is not held', () => {
    const updates = {grantTypes: ['client_credentials'], pkceRequired: false};

    expect(applyAgentPkceRule(updates)).toBe(updates);
  });

  it('should leave the updates unchanged when they do not change the grant types', () => {
    const updates = {backchannelLogoutUri: 'https://agent.example.com/bcl'};

    expect(applyAgentPkceRule(updates)).toBe(updates);
  });

  it('should not mutate the updates it is given', () => {
    const updates = {grantTypes: ['authorization_code']};
    applyAgentPkceRule(updates);

    expect(updates).toEqual({grantTypes: ['authorization_code']});
  });
});
