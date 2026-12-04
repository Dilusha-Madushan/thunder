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

package identitygovernance

import (
	"fmt"

	"github.com/thunder-id/thunderid/internal/serverconfig"
	"github.com/thunder-id/thunderid/internal/system/database/provider"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize builds the identity governance service. entityState and serverConfig are required: the
// accountAccess section and the lock email's default sender are read through serverConfig. dbProvider
// supplies the runtime transactioner that counts a failure and forms its lock together. The returned
// notifier is nil when none is built; the caller stops it at shutdown. bus is required: the service
// publishes the audit event of every lock it forms and every unlock, suspend and unsuspend on it.
func Initialize(dbProvider provider.DBProviderInterface, entityState entityStateProvider,
	serverConfig serverconfig.ServerConfigService, cfg Config,
	notifications *NotificationDependencies, authorizer sysauthz.SystemAuthorizationServiceInterface,
	observability providers.ObservabilityProvider,
	bus eventbus.EventBusInterface) (IdentityGovernanceServiceInterface, LockNotifierInterface, error) {
	if bus == nil {
		return nil, nil, errNilEventBus
	}
	if entityState == nil {
		return nil, nil, errNoEntityStateProvider
	}
	if serverConfig == nil {
		return nil, nil, errNoServerConfigService
	}
	if dbProvider == nil {
		return nil, nil, errNoDBProvider
	}

	transactioner, err := dbProvider.GetRuntimePersistentDBTransactioner()
	if err != nil {
		return nil, nil, fmt.Errorf(
			"failed to get runtime persistent DB transactioner for identity governance: %w", err)
	}

	source := newAccountAccessSource(cfg.AccountAccess, serverConfig)
	var notifier LockNotifierInterface
	if notifications != nil && notifications.Templates != nil && notifications.Senders != nil &&
		notifications.EntityTypes != nil {
		// Built even when the email is off or no default sender is set, since both are read per notice.
		notifier = newLockEmailNotifier(source, serverConfig, entityState, notifications.EntityTypes,
			notifications.Templates, notifications.Senders)
	}

	service := newIdentityGovernanceService(entityState, source, transactioner, notifier, authorizer, observability,
		bus)
	return service, notifier, nil
}
