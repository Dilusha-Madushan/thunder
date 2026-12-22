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

import {OAuth2GrantTypes, TokenEndpointAuthMethods} from '../models/oauth';
import type {OAuth2Config} from '../models/oauth';

/**
 * A rule a client configuration breaks that the server refuses on save. Every rule has its own id, so each page
 * words it for its own layout and says exactly what to fix.
 */
export type OAuth2ConfigIssue =
  | 'publicClientWithClientCredentials'
  | 'publicClientWithJwtBearer'
  | 'publicClientWithCiba'
  | 'missingCibaFlow';

/** Grants that need a confidential client, with the issue raised when a public client holds one. */
const PUBLIC_CLIENT_GRANT_ISSUES: readonly (readonly [grant: string, issue: OAuth2ConfigIssue])[] = [
  [OAuth2GrantTypes.CLIENT_CREDENTIALS, 'publicClientWithClientCredentials'],
  [OAuth2GrantTypes.JWT_BEARER, 'publicClientWithJwtBearer'],
  [OAuth2GrantTypes.CIBA, 'publicClientWithCiba'],
];

/** Page state the rules need besides the OAuth2 config itself. */
export interface OAuth2IssueContext {
  /** The CIBA flow currently selected, saved or edited. */
  cibaFlowId?: string;
}

/**
 * Lists every rule the configuration breaks, in a stable order. A client that authenticates with `none` is a
 * public client whatever its flag says, which is how the server reads it. Grants and settings the Console keeps
 * consistent while editing are not repeated here, so this covers what a stored or just-edited configuration
 * can still get wrong.
 */
export function getOAuth2ConfigIssues(
  config: Partial<Pick<OAuth2Config, 'publicClient' | 'grantTypes' | 'tokenEndpointAuthMethod'>> | undefined,
  context: OAuth2IssueContext = {},
): OAuth2ConfigIssue[] {
  const grantTypes = config?.grantTypes ?? [];
  const isPublic = config?.publicClient === true || config?.tokenEndpointAuthMethod === TokenEndpointAuthMethods.NONE;
  const issues: OAuth2ConfigIssue[] = [];

  if (isPublic) {
    PUBLIC_CLIENT_GRANT_ISSUES.forEach(([grant, issue]) => {
      if (grantTypes.includes(grant)) issues.push(issue);
    });
  }
  if (grantTypes.includes(OAuth2GrantTypes.CIBA) && !context.cibaFlowId) {
    issues.push('missingCibaFlow');
  }
  return issues;
}
