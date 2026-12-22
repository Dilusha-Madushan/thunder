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

package idp

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// BasicIDPDTO represents a basic data transfer object for an identity provider.
type BasicIDPDTO struct {
	ID           string
	Name         string
	Description  string
	Type         providers.IDPType
	OUID         string
	IsReadOnly   bool
	IDJagEnabled *bool
}

// ResolvedAuthorizationMapping is the authorization targets a connection's mapping grants for a
// federated identity's claims.
type ResolvedAuthorizationMapping struct {
	// Targets holds the rule and direct targets, or only the rule targets when Complete is false.
	Targets []providers.AuthorizationTarget
	// Ambiguous holds the groups and roles a direct mapping name matched more than once. They are
	// neither granted nor removed.
	Ambiguous []providers.AuthorizationTarget
	// MapsGroups and MapsRoles report whether the mapping can resolve groups and roles.
	MapsGroups bool
	MapsRoles  bool
	// Complete is false when the direct lookups failed.
	Complete bool
}

// DirectTargetResolver resolves a connection's direct authorization mapping for claims.
type DirectTargetResolver func(ctx context.Context, idp *providers.IDPDTO,
	claims map[string]interface{}) ([]providers.AuthorizationTarget, []providers.AuthorizationTarget,
	*tidcommon.ServiceError)

// TrustedCertificate is a named X.509 certificate a credential issuer connection trusts to sign the
// credentials it issues.
type TrustedCertificate struct {
	Name        string `json:"name" yaml:"name"`
	Certificate string `json:"certificate" yaml:"certificate"`
}
