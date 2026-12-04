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
import {OAuth2GrantTypes} from '../../models/oauth';
import isJwtBearerOnlyGrantSet from '../isJwtBearerOnlyGrantSet';

describe('isJwtBearerOnlyGrantSet', () => {
  it('should be true when the JWT bearer grant is the only grant', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.JWT_BEARER])).toBe(true);
  });

  it('should be true when the JWT bearer grant is paired only with refresh_token', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.JWT_BEARER, OAuth2GrantTypes.REFRESH_TOKEN])).toBe(true);
  });

  it('should be false when the JWT bearer grant is paired with authorization_code', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.JWT_BEARER, OAuth2GrantTypes.AUTHORIZATION_CODE])).toBe(false);
  });

  it('should be false when the JWT bearer grant is paired with client_credentials', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.JWT_BEARER, OAuth2GrantTypes.CLIENT_CREDENTIALS])).toBe(false);
  });

  it('should be false when the JWT bearer grant is paired with token exchange', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.JWT_BEARER, OAuth2GrantTypes.TOKEN_EXCHANGE])).toBe(false);
  });

  it('should be false when the JWT bearer grant is absent', () => {
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.REFRESH_TOKEN])).toBe(false);
    expect(isJwtBearerOnlyGrantSet([OAuth2GrantTypes.AUTHORIZATION_CODE])).toBe(false);
  });

  it('should be false for an empty or missing grant list', () => {
    expect(isJwtBearerOnlyGrantSet([])).toBe(false);
    expect(isJwtBearerOnlyGrantSet(undefined)).toBe(false);
  });
});
