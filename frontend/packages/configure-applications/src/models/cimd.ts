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

import type {InboundAuthConfig} from './inbound-auth';
import type {OAuth2Config} from './oauth';

/**
 * How an MCP client identifies itself, chosen on the mcp-client template's Client identity step.
 *
 * @public
 */
export const McpClientIdentityModes = {
  /** The client publishes a Client ID Metadata Document at its client ID URL. */
  METADATA_DOCUMENT: 'metadataDocument',
  /** The administrator configures the client's redirect URIs and credentials. */
  MANUAL: 'manual',
} as const;

/**
 * @public
 */
export type McpClientIdentityMode = (typeof McpClientIdentityModes)[keyof typeof McpClientIdentityModes];

/**
 * The response of `POST /cimd/preview`: the values taken from a Client ID Metadata Document, in the
 * shape of the fields an application create request takes.
 *
 * @public
 */
export interface CimdPreviewResponse {
  name: string;
  url?: string;
  tosUri?: string;
  policyUri?: string;
  contacts?: string[];
  inboundAuthConfig: InboundAuthConfig[];
}

/**
 * What the administrator approves: the previewed values, with the details the review shows.
 *
 * @public
 */
export interface CimdPreview {
  clientId: string;
  clientIdHost: string;
  clientName: string;
  clientUri?: string;
  tosUri?: string;
  policyUri?: string;
  contacts: string[];
  tokenEndpointAuthMethod: string;
  jwksUri?: string;
  hasInlineJwks: boolean;
  redirectUris: string[];
  grantTypes: string[];
  loopbackOnly: boolean;
  /** The OAuth configuration to store, exactly as the preview returned it. */
  oauth2Config: OAuth2Config;
}
