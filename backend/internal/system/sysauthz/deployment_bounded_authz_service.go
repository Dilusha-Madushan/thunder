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

package sysauthz

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/security"
)

// deploymentBoundedAuthzService authorizes a caller on any organization unit in the deployment. The
// organization unit is a resource here, not a boundary: the deployment's own partitioning keeps the
// caller inside it.
type deploymentBoundedAuthzService struct {
	*systemAuthorizationService
}

// newDeploymentBoundedAuthzService returns a deploymentBoundedAuthzService.
func newDeploymentBoundedAuthzService() *deploymentBoundedAuthzService {
	return &deploymentBoundedAuthzService{systemAuthorizationService: newSystemAuthorizationService()}
}

// IsActionAllowed allows a caller holding the action's permission on any organization unit in the
// deployment, including creating root organization units.
func (s *deploymentBoundedAuthzService) IsActionAllowed(ctx context.Context, action security.Action,
	actionCtx *ActionContext) (bool, *tidcommon.ServiceError) {
	if allowed, decided := s.authorizeCaller(ctx, action, actionCtx); decided {
		return allowed, nil
	}

	logger := s.logger.WithContext(ctx)
	if logger.IsDebugEnabled() {
		logger.Debug(ctx, "Authorization granted",
			log.String("action", string(action)),
			log.MaskedString("subject", security.GetSubject(ctx)))
	}
	return true, nil
}

// GetAccessibleResources returns every resource in the deployment to a caller holding the action's
// permission.
func (s *deploymentBoundedAuthzService) GetAccessibleResources(ctx context.Context, action security.Action,
	resourceType security.ResourceType) (*AccessibleResources, *tidcommon.ServiceError) {
	if result, decided := s.authorizeListCaller(ctx, action, resourceType); decided {
		return result, nil
	}
	return &AccessibleResources{AllAllowed: true}, nil
}

// GetBoundary returns the deployment boundary, which confines a caller to no organization unit.
func (s *deploymentBoundedAuthzService) GetBoundary(context.Context) Boundary {
	return Boundary{Type: BoundaryTypeDeployment}
}

// SetOUHierarchyResolver ignores the resolver, since the deployment boundary never consults the
// organization unit hierarchy.
func (s *deploymentBoundedAuthzService) SetOUHierarchyResolver(OUHierarchyResolver) {}
