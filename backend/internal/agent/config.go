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

package agent

import (
	"strings"
	"time"

	"github.com/thunder-id/thunderid/internal/system/config"
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	declarativeresource "github.com/thunder-id/thunderid/internal/system/declarative_resource"
)

// getAgentStoreMode determines the store mode for agents from config.
//
// Resolution order:
//  1. If Agent.Store is explicitly configured, use it.
//  2. Otherwise fall back to global DeclarativeResources.Enabled:
//     - If enabled: return "declarative"
//     - If disabled: return "mutable"
func getAgentStoreMode() serverconst.StoreMode {
	store := strings.ToLower(strings.TrimSpace(config.GetServerRuntime().Config.Agent.Store))
	switch serverconst.StoreMode(store) {
	case serverconst.StoreModeMutable, serverconst.StoreModeDeclarative, serverconst.StoreModeComposite:
		return serverconst.StoreMode(store)
	}
	if declarativeresource.IsDeclarativeModeEnabled() {
		return serverconst.StoreModeDeclarative
	}
	return serverconst.StoreModeMutable
}

// getAgentIndexedAttributes returns the entity attribute names that agents need indexed for fast
// lookups and schema uniqueness checks.
func getAgentIndexedAttributes() []string {
	return []string{"name"}
}

// getTokenLeeway returns the deployment's JWT leeway. A revocation's cutoff is placed that far ahead, so a token
// issued while it is written is still covered.
func getTokenLeeway() time.Duration {
	return time.Duration(max(config.GetServerRuntime().Config.JWT.Leeway, 0)) * time.Second
}
