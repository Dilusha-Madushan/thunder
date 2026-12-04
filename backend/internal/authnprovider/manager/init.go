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
	"github.com/thunder-id/thunderid/internal/authnprovider/federatedsync"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize creates a new AuthnProviderManager. defaultProvider is required. bus is required: the
// manager publishes the audit event of every credential it enrolls on it. federatedSync syncs federated
// sign-ins to the accounts holding their links. Without it no sign-in is synced.
func Initialize(defaultProvider providers.AuthnProviderInterface,
	others map[string]providers.CustomAuthnProvider, bus eventbus.EventBusInterface,
	federatedSync federatedsync.FederatedSyncServiceInterface) (providers.AuthnProviderManager, error) {
	if bus == nil {
		return nil, errNilEventBus
	}
	return newAuthnProviderManager(defaultProvider, others, bus, federatedSync)
}
