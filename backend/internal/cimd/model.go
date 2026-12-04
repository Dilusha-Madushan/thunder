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

package cimd

import (
	"encoding/json"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// cimdDocument holds the Client ID Metadata Document fields ThunderID reads.
type cimdDocument struct {
	ClientID                string          `json:"client_id"`
	ClientName              string          `json:"client_name"`
	ClientURI               string          `json:"client_uri"`
	TosURI                  string          `json:"tos_uri"`
	PolicyURI               string          `json:"policy_uri"`
	Contacts                []string        `json:"contacts"`
	RedirectURIs            []string        `json:"redirect_uris"`
	GrantTypes              []string        `json:"grant_types"`
	TokenEndpointAuthMethod string          `json:"token_endpoint_auth_method"`
	JWKSURI                 string          `json:"jwks_uri"`
	JWKS                    json.RawMessage `json:"jwks"`
	ClientSecret            string          `json:"client_secret"`
}

// PreviewRequest is the request body of a Client ID Metadata Document preview.
type PreviewRequest struct {
	ClientID string `json:"clientId"`
}

// PreviewResponse holds the values taken from a Client ID Metadata Document, in the shape of the
// fields a create request takes.
type PreviewResponse struct {
	Name              string                                  `json:"name"`
	URL               string                                  `json:"url,omitempty"`
	TosURI            string                                  `json:"tosUri,omitempty"`
	PolicyURI         string                                  `json:"policyUri,omitempty"`
	Contacts          []string                                `json:"contacts,omitempty"`
	InboundAuthConfig []providers.InboundAuthConfigWithSecret `json:"inboundAuthConfig"`
}
