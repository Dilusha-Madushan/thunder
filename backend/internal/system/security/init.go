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
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/jose/jwt"
)

// Initialize creates and returns the security middleware with necessary authenticators. The
// revocationEnforcer is consulted after authentication to reject revoked tokens; expectedAud, if
// non-empty, is the required audience.
//
// managementAPIKeyHash, when configured, admits a second mechanism for the import and the
// variable store APIs only. It is registered ahead of the JWT authenticator and claims every request on
// those paths that carries an API-Key header: a key that does not hash to the digest is refused, not
// passed on. A request without the header falls through to JWT unchanged.
func Initialize(jwtService jwt.JWTServiceInterface, revocationEnforcer RevocationEnforcerInterface,
	expectedAud string, managementAPIKeyHash string,
) (func(http.Handler) http.Handler, error) {
	authenticators := make([]AuthenticatorInterface, 0, 2)

	if digest := managementAPIKeyDigest(managementAPIKeyHash); digest != "" {
		managementAuthenticator, err := newManagementAPIKeyAuthenticator(digest, managementAPIKeyPaths)
		if err != nil {
			return nil, err
		}
		authenticators = append(authenticators, managementAuthenticator)
	}
	authenticators = append(authenticators, newJWTAuthenticator(jwtService, expectedAud))

	securityService, err := newSecurityService(
		authenticators, revocationEnforcer, publicPaths, apiPermissionEntries)
	if err != nil {
		return nil, err
	}
	return middleware(securityService)
}
