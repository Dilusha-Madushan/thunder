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
	"maps"

	authnprovidercm "github.com/thunder-id/thunderid/internal/authnprovider/common"
	"github.com/thunder-id/thunderid/internal/idp"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// BuildFederatedAuthResult maps the federated identity's raw claims to local attributes and returns the
// token that names the identity. It is the shared entry point every federated authenticator calls, so
// mapping is applied uniformly.
func BuildFederatedAuthResult(idpDTO *providers.IDPDTO, sub string,
	claims map[string]interface{}) *AuthnResult {
	mappings := idp.GetAttributeMappings(idpDTO, claims)
	mappedClaims := idp.ApplyAttributeMappings(claims, mappings)

	token := map[string]interface{}{
		authnprovidercm.UserAttributeFederatedIdpID: idpDTO.ID,
		authnprovidercm.ClaimSub:                    sub,
	}

	// Linking filters go under their own key so claim values cannot overwrite the identity keys.
	if idpDTO.AttributeConfiguration != nil {
		filters := idp.BuildAccountLinkingFilters(idpDTO.AttributeConfiguration.AccountLinking, mappedClaims, mappings)
		if len(filters) > 0 {
			token[authnprovidercm.AccountLinkingFiltersKey] = filters
		}
	}

	// A connection may map any claim onto the local attribute sub. The flow records the link from the
	// published sub, so it carries the verified subject whatever the mappings say. With no mappings the
	// mapped claims are the received ones, so the write goes to a copy.
	mappedClaims = maps.Clone(mappedClaims)
	if mappedClaims == nil {
		mappedClaims = map[string]interface{}{}
	}
	mappedClaims[authnprovidercm.ClaimSub] = sub

	return &AuthnResult{
		Token:               token,
		AuthenticatedClaims: mappedClaims,
		ReceivedClaims:      claims,
	}
}
