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

// Package identitygovernanceprovider adapts the governance service to the runtime-facing governance
// port. It grants runtime privilege for access checks, and supplies a disabled provider for
// deployments that turn identity governance off.
package identitygovernanceprovider

import (
	"context"

	"github.com/thunder-id/thunderid/internal/identitygovernance"
	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize initializes the identity governance provider of the configured type.
func Initialize(
	governance identitygovernance.IdentityGovernanceServiceInterface,
	cfg config.IdentityGovernanceProviderConfig,
) providers.IdentityGovernanceProvider {
	switch cfg.Type {
	case providerTypeDisabled:
		logger := log.GetLogger().With(log.String(log.LoggerKeyComponentName, "IdentityGovernanceProvider"))
		logger.Debug(context.Background(), "Identity governance provider is disabled")
		return newDisabledIdentityGovernanceProvider()
	default:
		return newDefaultIdentityGovernanceProvider(governance)
	}
}
