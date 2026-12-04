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

import {isCimdGrantAllowed} from './oauth2Rules';
import {OAuth2GrantTypes} from '../models/oauth';
import type {OAuth2Config} from '../models/oauth';

/**
 * Applies a re-fetched metadata document to a CIMD client's OAuth configuration. The document owns the
 * redirect URIs, the authentication method and its keys, PKCE, and the grants it declares. The other
 * grants the application already holds are kept while the document rules still permit them for the
 * document's authentication method; when token exchange is dropped that way, identity assertions are
 * turned off. Every other setting stays as configured.
 */
export default function mergeCimdPreview(current: OAuth2Config, preview: OAuth2Config): OAuth2Config {
  const previewGrants = preview.grantTypes ?? [];
  const keptGrants = (current.grantTypes ?? []).filter(
    (grant) =>
      grant !== OAuth2GrantTypes.AUTHORIZATION_CODE &&
      !previewGrants.includes(grant) &&
      isCimdGrantAllowed(grant, preview.tokenEndpointAuthMethod),
  );
  const grantTypes = [...previewGrants, ...keptGrants];
  const {token} = current;
  const turnsIdJagOff = token?.idJag?.enabled === true && !grantTypes.includes(OAuth2GrantTypes.TOKEN_EXCHANGE);

  return {
    ...current,
    redirectUris: preview.redirectUris,
    tokenEndpointAuthMethod: preview.tokenEndpointAuthMethod,
    publicClient: preview.publicClient,
    pkceRequired: preview.pkceRequired,
    certificate: preview.certificate ?? null,
    grantTypes,
    ...(token && turnsIdJagOff && {token: {...token, idJag: {...token.idJag, enabled: false}}}),
  };
}
