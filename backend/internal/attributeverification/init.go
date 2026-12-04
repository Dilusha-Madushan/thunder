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

package attributeverification

import (
	"github.com/thunder-id/thunderid/internal/entity"
	"github.com/thunder-id/thunderid/internal/entitytype"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize builds the attribute verification service over the entity service, which stores the
// verification, the entity type service, which declares the contact attributes, and the authorizer, which
// confines a caller to the users it may update.
func Initialize(entityService entity.EntityServiceInterface, entityTypeService entitytype.EntityTypeServiceInterface,
	observability providers.ObservabilityProvider,
	authorizer sysauthz.SystemAuthorizationServiceInterface) AttributeVerificationServiceInterface {
	return newAttributeVerificationService(entityService, entityTypeService, observability, authorizer)
}
