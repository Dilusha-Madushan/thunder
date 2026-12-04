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

// Package actorprovider resolves inbound actors (applications, agents, and similar entities)
// for runtime layers that need a unified view of inbound-client and backing records.
package actorprovider

import (
	"github.com/thunder-id/thunderid/internal/entityprovider"
	"github.com/thunder-id/thunderid/internal/entitytype"
	"github.com/thunder-id/thunderid/internal/inboundclient"
	"github.com/thunder-id/thunderid/internal/role"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize creates the default ActorProvider backed by inbound-client, entity-provider,
// authentication provider, and role services. rulesResolvers holds the client rules resolver of each
// entity category that has rules.
func Initialize(
	inboundClient inboundclient.InboundClientServiceInterface,
	entityProvider entityprovider.EntityProviderInterface,
	authnProvider providers.AuthnProviderManager,
	roleService role.RoleServiceInterface,
	entityTypeService entitytype.EntityTypeServiceInterface,
	rulesResolvers map[providers.EntityCategory]ClientRulesResolverInterface,
) providers.ActorProvider {
	return newActorProvider(inboundClient, entityProvider, authnProvider, roleService, entityTypeService,
		rulesResolvers)
}
