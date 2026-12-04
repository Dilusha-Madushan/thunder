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

// Package authzenpdp manages AuthZEN PDP connections.
package authzenpdp

import (
	"strings"

	"github.com/thunder-id/thunderid/internal/entitytype"
	"github.com/thunder-id/thunderid/internal/ou"
	"github.com/thunder-id/thunderid/internal/system/config"
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	"github.com/thunder-id/thunderid/internal/system/database/provider"
	declarativeresource "github.com/thunder-id/thunderid/internal/system/declarative_resource"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
)

// Initialize creates the AuthZEN PDP connection service with its production store.
//
// bus is required: the service publishes the audit event of every connection it creates, updates or
// deletes on it.
func Initialize(
	defaults config.AuthZENPDPConfig,
	entityTypes entitytype.EntityTypeServiceInterface,
	ouService ou.OrganizationUnitServiceInterface,
	bus eventbus.EventBusInterface,
) (AuthZENPDPServiceInterface, error) {
	if bus == nil {
		return nil, errNilEventBus
	}
	transactioner, err := provider.GetDBProvider().GetConfigDBTransactioner()
	if err != nil {
		return nil, err
	}
	return newAuthZENPDPService(initializeStore(defaults), defaults, transactioner, entityTypes, ouService,
		bus), nil
}

// ShouldLoadDeclarativeAuthZENPDPResources reports whether the file store is enabled.
func ShouldLoadDeclarativeAuthZENPDPResources() bool {
	mode := resolvedStoreMode(config.GetServerRuntime().Config.AuthZENPDP)
	return mode == serverconst.StoreModeDeclarative || mode == serverconst.StoreModeComposite
}

// initializeStore selects the mutable, declarative, or composite connection store.
func initializeStore(defaults config.AuthZENPDPConfig) authZENPDPStoreInterface {
	mode := resolvedStoreMode(defaults)
	switch mode {
	case serverconst.StoreModeDeclarative:
		return newFileBasedStore()
	case serverconst.StoreModeComposite:
		return newCompositeStore(newFileBasedStore(), newAuthZENPDPStore())
	default:
		return newAuthZENPDPStore()
	}
}

// resolvedStoreMode returns the configured store mode or its declarative-mode default.
func resolvedStoreMode(defaults config.AuthZENPDPConfig) serverconst.StoreMode {
	mode := strings.ToLower(strings.TrimSpace(defaults.Store))
	if mode == "" {
		if declarativeresource.IsDeclarativeModeEnabled() {
			mode = string(serverconst.StoreModeDeclarative)
		} else {
			mode = string(serverconst.StoreModeMutable)
		}
	}
	return serverconst.StoreMode(mode)
}
