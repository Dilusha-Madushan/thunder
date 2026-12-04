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

package identitygovernanceprovider

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// disabledIdentityGovernanceProvider permits access without storing governance state.
type disabledIdentityGovernanceProvider struct{}

// newDisabledIdentityGovernanceProvider creates a provider for deployments without governance.
func newDisabledIdentityGovernanceProvider() providers.IdentityGovernanceProvider {
	return &disabledIdentityGovernanceProvider{}
}

// EvaluateAccess admits every check.
func (p *disabledIdentityGovernanceProvider) EvaluateAccess(_ context.Context, _ string,
	_ providers.AccessPlane, _ providers.AuthenticationMethod) (providers.AccessDecision, *tidcommon.ServiceError) {
	return providers.AccessDecision{Admitted: true}, nil
}

// AdmitSignIn admits and clears nothing, as EvaluateAccess does.
func (p *disabledIdentityGovernanceProvider) AdmitSignIn(_ context.Context,
	_ string) (providers.AccessDecision, *tidcommon.ServiceError) {
	return providers.AccessDecision{Admitted: true}, nil
}

// RecordLogin records nothing.
func (p *disabledIdentityGovernanceProvider) RecordLogin(_ context.Context, _ string,
) *tidcommon.ServiceError {
	return nil
}

// Unlock is unavailable without governance.
func (p *disabledIdentityGovernanceProvider) Unlock(_ context.Context, _ string,
) *tidcommon.ServiceError {
	return &errGovernanceUnavailable
}

// Suspend is unavailable without governance.
func (p *disabledIdentityGovernanceProvider) Suspend(_ context.Context, _, _ string,
) *tidcommon.ServiceError {
	return &errGovernanceUnavailable
}

// ValidateSuspend is unavailable without governance.
func (p *disabledIdentityGovernanceProvider) ValidateSuspend(_ context.Context, _, _ string,
) *tidcommon.ServiceError {
	return &errGovernanceUnavailable
}

// Unsuspend is unavailable without governance.
func (p *disabledIdentityGovernanceProvider) Unsuspend(_ context.Context, _ string,
) *tidcommon.ServiceError {
	return &errGovernanceUnavailable
}
