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

package usermgtprovider

import (
	"context"
	"encoding/json"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// disabledUserMgtProvider is a user management provider that rejects all operations.
type disabledUserMgtProvider struct{}

// NewDisabledUserMgtProvider creates a user management provider that rejects every operation. It is
// the fallback for deployments and embedders that do not provision users from the runtime.
func NewDisabledUserMgtProvider() providers.UserMgtProvider {
	return &disabledUserMgtProvider{}
}

func (p *disabledUserMgtProvider) CreateUser(
	_ context.Context, _ *providers.User,
) (*providers.User, *tidcommon.ServiceError) {
	return nil, &ErrorUserProvisioningDisabled
}

// UpdateUserCredentials rejects the update, since the provider is disabled.
func (p *disabledUserMgtProvider) UpdateUserCredentials(
	_ context.Context, _ string, _ json.RawMessage,
) *tidcommon.ServiceError {
	return &ErrorUserManagementDisabled
}

// ValidateRemoveUserCredential rejects the invalidation, since the provider is disabled.
func (p *disabledUserMgtProvider) ValidateRemoveUserCredential(
	_ context.Context, _, _ string,
) *tidcommon.ServiceError {
	return &ErrorUserManagementDisabled
}

// RemoveUserCredential rejects the invalidation, since the provider is disabled.
func (p *disabledUserMgtProvider) RemoveUserCredential(
	_ context.Context, _, _ string,
) (string, *tidcommon.ServiceError) {
	return "", &ErrorUserManagementDisabled
}

// IsUserCredentialUnchangedSince rejects the check, since the provider is disabled.
func (p *disabledUserMgtProvider) IsUserCredentialUnchangedSince(
	_ context.Context, _, _ string,
) (bool, *tidcommon.ServiceError) {
	return false, &ErrorUserManagementDisabled
}
