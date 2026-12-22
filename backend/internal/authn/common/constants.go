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

package common

import (
	"time"
)

// DefaultHTTPTimeout is the default timeout duration for HTTP federated IDP requests.
const DefaultHTTPTimeout = 5 * time.Second

// IDPRequestTimeout bounds a request to a federated identity provider's token or user info endpoint.
const IDPRequestTimeout = 30 * time.Second

// Authenticator name constants.
const (
	AuthenticatorCredentials = "CredentialsAuthenticator"
	AuthenticatorSMSOTP      = "SMSOTPAuthenticator"
	AuthenticatorOTP         = "OTPAuthenticator"
	AuthenticatorMagicLink   = "MagicLinkAuthenticator"
	AuthenticatorGoogle      = "GoogleOIDCAuthenticator"
	AuthenticatorGithub      = "GithubOAuthAuthenticator"
	AuthenticatorOAuth       = "OAuthAuthenticator"
	AuthenticatorOIDC        = "OIDCAuthenticator"
	AuthenticatorPasskey     = "Passkey"
	AuthenticatorOpenID4VP   = "OpenID4VPAuthenticator"
	AuthenticatorTOTP        = "TOTPAuthenticator"
)

// AuthenticationFactor represents the type of authentication factor.
type AuthenticationFactor string

const (
	// FactorKnowledge represents "something you know" (e.g., password, PIN).
	FactorKnowledge AuthenticationFactor = "KNOWLEDGE"
	// FactorPossession represents "something you have" (e.g., OTP device, SMS).
	FactorPossession AuthenticationFactor = "POSSESSION"
	// FactorInherence represents "something you are" (e.g., biometrics).
	FactorInherence AuthenticationFactor = "INHERENCE"
)

// UserAttributeUserID is the user attribute key for user ID in authentication results.
const UserAttributeUserID = "userID"
