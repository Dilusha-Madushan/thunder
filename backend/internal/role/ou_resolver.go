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

package role

import (
	"context"
	"errors"

	oupkg "github.com/thunder-id/thunderid/internal/ou"
)

// ouRoleResolverAdapter implements oupkg.OURoleResolver using the role service, so the OU package
// lists roles without depending on the role package.
type ouRoleResolverAdapter struct {
	service RoleServiceInterface
}

// newOURoleResolver creates a new OURoleResolver backed by the given role service.
func newOURoleResolver(service RoleServiceInterface) oupkg.OURoleResolver {
	return &ouRoleResolverAdapter{service: service}
}

// GetRoleListByOUID returns one page of the roles an organization unit owns, followed by the ones
// shared with it, and the total across every page.
func (a *ouRoleResolverAdapter) GetRoleListByOUID(
	ctx context.Context, ouID string, limit, offset int,
) ([]oupkg.Role, int, error) {
	list, svcErr := a.service.GetRoleList(ctx, limit, offset, map[string]interface{}{"ouId": ouID})
	if svcErr != nil {
		return nil, 0, errors.New(svcErr.Error.DefaultValue)
	}

	result := make([]oupkg.Role, len(list.Roles))
	for i, r := range list.Roles {
		result[i] = oupkg.Role{
			ID: r.ID, Name: r.Name, Description: r.Description, IsReadOnly: r.IsReadOnly, IsOwnedByOU: r.IsOwnedByOU,
		}
	}

	return result, list.TotalResults, nil
}
