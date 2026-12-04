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

package application

import (
	authnprovidercm "github.com/thunder-id/thunderid/internal/authnprovider/common"
)

// Field keys for entity system attributes.
const (
	fieldName         = "name"
	fieldDescription  = "description"
	fieldClientID     = "clientId"
	fieldClientSecret = authnprovidercm.CredentialTypeClientSecret
	fieldFlowSecret   = authnprovidercm.CredentialTypeFlowSecret
)

// Field keys for application config properties.
const (
	propURL         = "url"
	propTosURI      = "tos_uri"
	propPolicyURI   = "policy_uri"
	propContacts    = "contacts"
	propType        = "type"
	propTemplate    = "template"
	propMetadata    = "metadata"
	propOAuthConfig = "oauth_config"
)

// projectIDQueryParam is the query parameter that lists the applications of one project.
const projectIDQueryParam = "projectId"

// clientSecretNotice is what the regenerate_application_secret tool says about the secret it returns.
const clientSecretNotice = "This is the only time this client secret is shown, and no tool can return it again. " +
	"Hand it to the administrator to keep in a secret manager, and don't repeat it in the conversation."

// clientSecretDisposition is what an update does with the application's client secret.
type clientSecretDisposition int

const (
	// clientSecretUnchanged: no secret was supplied, the client has no use for one, or the one
	// supplied is the one the application already has.
	clientSecretUnchanged clientSecretDisposition = iota
	// clientSecretSet: the application had no secret and gets one, so nothing was issued under one.
	clientSecretSet
	// clientSecretRotated: the supplied secret replaces the one the application has.
	clientSecretRotated
)
