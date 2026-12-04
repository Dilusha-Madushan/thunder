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

package model

// ApplicationArtifactProfile describes the artifacts an application issues: the OAuth client they
// carry, and the longest any of them can live. It is a fact about the application rather than a plan
// for one operation on it. A revocation is one consumer, which sizes a deny-list row from the lifetime.
type ApplicationArtifactProfile struct {
	// ClientKey is the application's OAuth client id, the value already-issued artifacts carry. It is
	// empty for an application with no OAuth component, which issues no artifacts.
	ClientKey string
	// MaxLifetimeSeconds is the longest an artifact issued to this client can remain valid. Zero means
	// the application states no opinion, leaving a consumer on its own configured default.
	MaxLifetimeSeconds int64
}

// ClientSecretResponse carries a newly generated client secret. It is returned once, when the secret is
// generated, and no read returns it again.
type ClientSecretResponse struct {
	ClientSecret string `json:"clientSecret"`
	// RevocationIncomplete is set when the secret is stored but revoking the tokens issued while it was
	// being written failed. Regenerating again revokes them.
	RevocationIncomplete bool `json:"revocationIncomplete,omitempty"`
	// Revoked reports that the tokens the old secret issued were revoked. It is false where the server runs no
	// revocation, as on a control plane, and when the revocation was incomplete.
	Revoked bool `json:"-"`
}

// RegenerateClientSecretOutput is what the regenerate_application_secret tool returns.
type RegenerateClientSecretOutput struct {
	ClientSecret string `json:"clientSecret" jsonschema:"The new client secret"`
	// RevocationIncomplete is set when the tokens issued while the secret was replaced may not be revoked;
	// regenerating again revokes them.
	RevocationIncomplete bool   `json:"revocationIncomplete,omitempty" jsonschema:"Revoking recent tokens failed"`
	Notice               string `json:"notice" jsonschema:"How to handle the new client secret"`
}
