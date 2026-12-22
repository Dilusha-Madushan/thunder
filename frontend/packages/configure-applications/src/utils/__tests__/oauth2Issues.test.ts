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
import {OAuth2GrantTypes} from '../../models/oauth';
import {getOAuth2ConfigIssues} from '../oauth2Issues';

describe('getOAuth2ConfigIssues', () => {
  const withFlow = {cibaFlowId: 'ciba-flow'};

  it.each([
    [OAuth2GrantTypes.CIBA, 'publicClientWithCiba'],
    [OAuth2GrantTypes.CLIENT_CREDENTIALS, 'publicClientWithClientCredentials'],
    [OAuth2GrantTypes.JWT_BEARER, 'publicClientWithJwtBearer'],
  ])('should name the rule a public client breaks by holding %s', (grant, issue) => {
    expect(
      getOAuth2ConfigIssues({publicClient: true, grantTypes: [OAuth2GrantTypes.AUTHORIZATION_CODE, grant]}, withFlow),
    ).toEqual([issue]);
  });

  it('should read the none authentication method as a public client even when the flag is off', () => {
    expect(
      getOAuth2ConfigIssues(
        {publicClient: false, tokenEndpointAuthMethod: 'none', grantTypes: [OAuth2GrantTypes.CIBA]},
        withFlow,
      ),
    ).toEqual(['publicClientWithCiba']);
  });

  it('should list every broken rule, each once, in a stable order', () => {
    expect(
      getOAuth2ConfigIssues({
        publicClient: true,
        tokenEndpointAuthMethod: 'none',
        grantTypes: [OAuth2GrantTypes.CIBA, OAuth2GrantTypes.JWT_BEARER, OAuth2GrantTypes.CLIENT_CREDENTIALS],
      }),
    ).toEqual([
      'publicClientWithClientCredentials',
      'publicClientWithJwtBearer',
      'publicClientWithCiba',
      'missingCibaFlow',
    ]);
  });

  it('should ask for a CIBA flow only while the CIBA grant is held and no flow is selected', () => {
    const confidential = {
      publicClient: false,
      grantTypes: [OAuth2GrantTypes.AUTHORIZATION_CODE, OAuth2GrantTypes.CIBA],
    };

    expect(getOAuth2ConfigIssues(confidential)).toEqual(['missingCibaFlow']);
    expect(getOAuth2ConfigIssues(confidential, {cibaFlowId: ''})).toEqual(['missingCibaFlow']);
    expect(getOAuth2ConfigIssues(confidential, withFlow)).toEqual([]);
    expect(getOAuth2ConfigIssues({publicClient: false, grantTypes: [OAuth2GrantTypes.AUTHORIZATION_CODE]})).toEqual([]);
  });

  it('should report nothing for a confidential client or an empty configuration', () => {
    expect(
      getOAuth2ConfigIssues(
        {
          publicClient: false,
          tokenEndpointAuthMethod: 'client_secret_basic',
          grantTypes: [OAuth2GrantTypes.CLIENT_CREDENTIALS, OAuth2GrantTypes.JWT_BEARER],
        },
        withFlow,
      ),
    ).toEqual([]);
    expect(getOAuth2ConfigIssues(undefined)).toEqual([]);
    expect(getOAuth2ConfigIssues({})).toEqual([]);
  });

  it('should leave a public client alone when it holds only grants a public client can use', () => {
    expect(
      getOAuth2ConfigIssues({
        publicClient: true,
        grantTypes: [OAuth2GrantTypes.AUTHORIZATION_CODE, OAuth2GrantTypes.REFRESH_TOKEN],
      }),
    ).toEqual([]);
  });
});
