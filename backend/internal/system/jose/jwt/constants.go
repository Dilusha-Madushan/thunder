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

package jwt

import "time"

const (
	// TokenTypeJWT is the standard JWT type header value used for general-purpose JWTs.
	TokenTypeJWT = "JWT"

	// TokenTypeAccessToken is the JWT type header value for access tokens as defined in RFC 9068.
	TokenTypeAccessToken = "at+jwt"

	// TokenTypeAccessTokenWithPrefix is the media-type form of the access token typ header. RFC 9068
	// requires validators to accept both this and TokenTypeAccessToken.
	TokenTypeAccessTokenWithPrefix = "application/at+jwt"

	// TokenTypeRefreshToken is the JWT type header value for refresh tokens. Refresh tokens
	// historically shared the generic "JWT" typ with ID tokens and were told apart only by their
	// access_token_sub claim; an explicit type makes them self-identifying, so a validator that
	// whitelists the types it accepts rejects a refresh token by default rather than by remembering
	// to check a claim. Validators accept both during the migration window.
	TokenTypeRefreshToken = "rt+jwt" //nolint:gosec // JWT typ header value, not a credential

	// TokenTypeIDJAG is the JWT type header value for an Identity Assertion Authorization Grant
	// (draft-ietf-oauth-identity-assertion-authz-grant).
	TokenTypeIDJAG = "oauth-id-jag+jwt" //nolint:gosec // JWT typ header value, not a credential

	// TokenTypeLogout is the JWT type header value for an OIDC Back-Channel Logout token.
	TokenTypeLogout = "logout+jwt" //nolint:gosec // JWT typ header value, not a credential

	// TokenTypeDeviceSecret is the JWT type header value for a device secret, which carries a subject's SSO
	// sessions. Its own type keeps it from being accepted where an access or subject token is expected.
	TokenTypeDeviceSecret = "sso-session+jwt" //nolint:gosec // JWT typ header value, not a credential
)

// jwksFetchTimeout bounds the retrieval of a JWKS.
const jwksFetchTimeout = 10 * time.Second
