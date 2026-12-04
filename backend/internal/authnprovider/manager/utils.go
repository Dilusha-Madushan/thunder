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

package manager

import (
	"maps"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"

	authnprovidercm "github.com/thunder-id/thunderid/internal/authnprovider/common"
)

// findPendingIdentity returns the first pending identity in authUser's provider states, with the provider
// holding it. A deferred sync signs in through the default provider, while the provider that verified the
// federated sign-in may be another one.
func findPendingIdentity(authUser providers.AuthUser) (string, *providers.FederatedIdentity) {
	for _, name := range authUser.ProviderNames() {
		if state, _ := authUser.StateFor(name); state.PendingIdentity != nil {
			return name, state.PendingIdentity
		}
	}
	return "", nil
}

// withSessionValues returns a copy of claims carrying values under the reserved session values claim.
func withSessionValues(claims providers.AuthenticatedClaims,
	values *authnprovidercm.SessionValues) providers.AuthenticatedClaims {
	withValues := make(providers.AuthenticatedClaims, len(claims)+1)
	maps.Copy(withValues, claims)
	withValues[authnprovidercm.ClaimSessionValues] = values
	return withValues
}
