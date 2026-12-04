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

package security

import (
	"context"

	"github.com/thunder-id/thunderid/internal/system/jose/jwt"
)

// BearerAuthenticator verifies bearer tokens and enforces revocation — the single authentication
// implementation shared by every HTTP surface that accepts this server's tokens (the REST API gate
// and the MCP server). A token rejected by one is rejected by the other, for the same reason.
type BearerAuthenticator struct {
	jwtService         jwt.JWTServiceInterface
	revocationEnforcer RevocationEnforcerInterface
	expectedAud        string
}

// NewBearerAuthenticator creates a new BearerAuthenticator. expectedAud, if non-empty, is required
// as the audience (RFC 8707 resource indicator) of every token, self-issued or from the trusted
// issuer, so a resource with its own identifier accepts only tokens issued for it; pass "" for the
// REST gate's behavior (see AuthenticateBearerToken).
func NewBearerAuthenticator(
	jwtService jwt.JWTServiceInterface, revocationEnforcer RevocationEnforcerInterface, expectedAud string,
) *BearerAuthenticator {
	return &BearerAuthenticator{
		jwtService: jwtService, revocationEnforcer: revocationEnforcer, expectedAud: expectedAud,
	}
}

// Authenticate verifies token — routing on issuer exactly as the REST gate does (self-issued, or a
// configured trusted issuer verified via JWKS), and against expectedAud if this authenticator was
// constructed with one — and rejects it if revocationEnforcer reports it as revoked. It returns the
// resulting SecurityContext on success.
func (a *BearerAuthenticator) Authenticate(ctx context.Context, token string) (*SecurityContext, error) {
	securityCtx, err := AuthenticateBearerToken(ctx, a.jwtService, token, a.expectedAud)
	if err != nil {
		return nil, err
	}

	// Revoked tokens are rejected as invalid, not disclosed as specifically revoked — same as the
	// REST gate's securityService.Process.
	if err := a.revocationEnforcer.EnsureNotRevoked(ctx, securityCtx.revocationIdentity()); err != nil {
		return nil, errInvalidToken
	}

	return securityCtx, nil
}
