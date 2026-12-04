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

package capability

import (
	"strings"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/security"
)

type ActionsTestSuite struct {
	suite.Suite
}

func TestActionsTestSuite(t *testing.T) {
	suite.Run(t, new(ActionsTestSuite))
}

func (s *ActionsTestSuite) SetupTest() {
	security.InitControlPlanePermissions("")
}

// catalogActions reads each catalog resource and the actions declared on it from the catalog
// permissions, such as "system:app:view".
func catalogActions() map[security.ResourceType][]string {
	catalog := map[security.ResourceType][]string{}
	for _, perm := range security.GetSystemPermissions().Catalog {
		if parts := strings.Split(perm, ":"); len(parts) == 3 {
			resource := security.ResourceType(parts[1])
			catalog[resource] = append(catalog[resource], parts[2])
		}
	}
	return catalog
}

// TestRequiredActionsMatchTheCatalog keeps the table in step with the system permission catalog, so the
// response reports every catalog action and nothing else, each lists its own action first, and no listed
// action needs the root permission.
func (s *ActionsTestSuite) TestRequiredActionsMatchTheCatalog() {
	catalog := catalogActions()
	s.Len(requiredActions, len(catalog))
	for resource, names := range catalog {
		s.Len(requiredActions[resource], len(names), resource)
		for _, name := range names {
			actions := requiredActions[resource][name]
			if !s.NotEmpty(actions, "%s:%s", resource, name) {
				continue
			}
			if resource != security.ResourceTypeI18n || name != "create" {
				s.Equal("system:"+string(resource)+":"+name, security.ResolveActionPermission(actions[0]),
					"the first action of %s:%s is not its own", resource, name)
			}
			for _, action := range actions {
				s.NotEqual(security.GetSystemRootPermission(), security.ResolveActionPermission(action),
					"%s:%s needs %s, which falls back to root", resource, name, action)
			}
		}
	}
}

// TestRequiredRoutesAreListed keeps the route table in step with the API permission map, so each route
// resolves to the permission the server requires for it, and no route resource shadows a catalog one. The
// Data Plane serves every route the table lists.
func (s *ActionsTestSuite) TestRequiredRoutesAreListed() {
	security.InitDataPlanePermissions("")
	for resource, names := range requiredRoutes {
		s.NotContains(requiredActions, resource)
		s.NotEmpty(names, resource)
		for name, routes := range names {
			s.NotEmpty(routes, "%s:%s", resource, name)
			for _, route := range routes {
				_, ok := security.ResolveAPIPermission(route)
				s.True(ok, "%s:%s needs %q, which the API permission map doesn't list", resource, name, route)
			}
		}
	}
}
