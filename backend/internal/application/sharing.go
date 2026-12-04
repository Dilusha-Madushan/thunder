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

package application

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

	"github.com/thunder-id/thunderid/internal/entity"
	"github.com/thunder-id/thunderid/internal/sharing"
	"github.com/thunder-id/thunderid/internal/system/security"
)

// ApplicationSharingType is the sharing framework's identifier for applications.
const ApplicationSharingType sharing.ResourceType = resourceTypeApplication

// applicationSharingDeclaration is how an application participates in sharing.
//
// Sharing an application lets the named organization units be given as the accessing organization
// unit on a token request, and places the application in their listings and reads, read only. It
// does not make it editable there.
type applicationSharingDeclaration struct {
	service ApplicationServiceInterface
}

// newApplicationSharingDeclaration returns the declaration registered with the sharing framework.
func newApplicationSharingDeclaration(service ApplicationServiceInterface) *applicationSharingDeclaration {
	return &applicationSharingDeclaration{service: service}
}

// ResourceType identifies applications to the sharing framework.
func (d *applicationSharingDeclaration) ResourceType() sharing.ResourceType {
	return ApplicationSharingType
}

// Unsharing an application revokes, so the declaration must keep implementing it.
var _ sharing.UnshareRevoker = (*applicationSharingDeclaration)(nil)

// UnshareRevocationFlow revokes, in a unit that loses the application, what was issued to it or through its OAuth
// client.
func (d *applicationSharingDeclaration) UnshareRevocationFlow() sharing.UnshareFlow {
	return sharing.UnshareFlow{Handle: entity.SystemFlowEntityUnsharePre, ResourceInput: entity.SystemFlowInputEntity,
		EveryUnit: true}
}

// Fields declares nothing: an application's configuration is global, not per-organization-unit
// state layered on a shared definition. A policy can only govern fields the type declares, so this
// is what makes "a sharee may not edit anything" true by construction.
func (d *applicationSharingDeclaration) Fields() []sharing.FieldDeclaration {
	return nil
}

// OwningOUID returns the organization unit that owns an application. It reads the application
// rather than its OAuth client, which carries no owning organization unit.
func (d *applicationSharingDeclaration) OwningOUID(
	ctx context.Context, resourceID string,
) (string, *tidcommon.ServiceError) {
	app, svcErr := d.service.GetApplication(security.WithRuntimeContext(ctx), resourceID)
	if svcErr != nil {
		return "", svcErr
	}
	return app.OUID, nil
}
