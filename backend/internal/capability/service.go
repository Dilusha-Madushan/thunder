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

// Package capability reports which management actions the caller may perform, so a client can decide
// what to offer. It decides nothing: every management API still authorizes its own requests.
package capability

import (
	"context"
	"slices"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

	"github.com/thunder-id/thunderid/internal/system/security"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
)

// capabilityService answers each catalog action through the server's system authorization service,
// with the checks that don't depend on a record.
type capabilityService struct {
	authzService     sysauthz.SystemAuthorizationServiceInterface
	projectsRequired bool
}

// newCapabilityService returns a capabilityService. projectsRequired is reported as is: only the Control Plane,
// which serves projects, sets it.
func newCapabilityService(authzService sysauthz.SystemAuthorizationServiceInterface,
	projectsRequired bool) *capabilityService {
	return &capabilityService{authzService: authzService, projectsRequired: projectsRequired}
}

// GetCapabilities returns the management actions the caller may perform, and where.
func (s *capabilityService) GetCapabilities(ctx context.Context) (*capabilitiesResponse, *tidcommon.ServiceError) {
	allowed := make(map[security.Action]bool)
	unbound := security.LacksOrganizationUnit(ctx)
	resources := make(map[security.ResourceType]map[string]bool, len(requiredActions)+len(requiredRoutes))
	for resource, catalogActions := range requiredActions {
		resources[resource] = make(map[string]bool, len(catalogActions))
		for name, actions := range catalogActions {
			if name != viewAction {
				actions = slices.Concat(catalogActions[viewAction], actions)
			}
			if unbound {
				resources[resource][name] = false
				continue
			}
			can, svcErr := s.allowsAll(ctx, actions, allowed)
			if svcErr != nil {
				return nil, svcErr
			}
			resources[resource][name] = can
		}
	}
	for resource, catalogRoutes := range requiredRoutes {
		resources[resource] = make(map[string]bool, len(catalogRoutes))
		for name, routes := range catalogRoutes {
			if name != viewAction {
				routes = slices.Concat(catalogRoutes[viewAction], routes)
			}
			resources[resource][name] = !unbound && allowsAllRoutes(ctx, routes)
		}
	}

	boundary := s.authzService.GetBoundary(ctx)
	return &capabilitiesResponse{
		Scope:     capabilityScope{Type: boundary.Type, OUID: boundary.OUID},
		Resources: resources,
		Projects:  projectCapabilities{Required: s.projectsRequired},
	}, nil
}

// allowsAll reports whether the caller may perform every one of actions, reusing and filling allowed so
// each action is evaluated once per request.
func (s *capabilityService) allowsAll(ctx context.Context, actions []security.Action,
	allowed map[security.Action]bool) (bool, *tidcommon.ServiceError) {
	for _, action := range actions {
		isAllowed, ok := allowed[action]
		if !ok {
			var svcErr *tidcommon.ServiceError
			isAllowed, svcErr = s.authzService.IsActionAllowed(ctx, action, nil)
			if svcErr != nil {
				return false, svcErr
			}
			allowed[action] = isAllowed
		}
		if !isAllowed {
			return false, nil
		}
	}
	return true, nil
}

// allowsAllRoutes reports whether the caller may call every one of routes, as the server's request
// authorization decides it. A route the API permission map doesn't list, such as the session listing on the
// Control Plane, isn't served there, so no caller may call it.
func allowsAllRoutes(ctx context.Context, routes []string) bool {
	permissions := security.GetPermissions(ctx)
	for _, route := range routes {
		required, listed := security.ResolveAPIPermission(route)
		if !listed || !security.HasSufficientSystemPermission(permissions, required) {
			return false
		}
	}
	return true
}
