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
	"testing"

	"github.com/stretchr/testify/require"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

	oupkg "github.com/thunder-id/thunderid/internal/ou"
)

func TestOURoleResolver_GetRoleListByOUID(t *testing.T) {
	ouFilter := map[string]interface{}{"ouId": "ou-1"}

	t.Run("owned roles come first, then shared ones", func(t *testing.T) {
		service := NewRoleServiceInterfaceMock(t)
		service.On("GetRoleList", context.Background(), 10, 0, ouFilter).
			Return(&RoleList{
				TotalResults: 7,
				Roles: []Role{
					{ID: "r1", Name: "Admin", Description: "Admin role", IsOwnedByOU: true},
					{ID: "r2", Name: "Viewer", Description: "Viewer role", IsReadOnly: true, IsOwnedByOU: true},
					{ID: "r3", Name: "Shared", IsReadOnly: true, IsOwnedByOU: false},
				},
			}, (*tidcommon.ServiceError)(nil)).Once()

		resolver := newOURoleResolver(service)
		roles, total, err := resolver.GetRoleListByOUID(context.Background(), "ou-1", 10, 0)

		require.NoError(t, err)
		require.Equal(t, 7, total)
		require.Equal(t, []oupkg.Role{
			{ID: "r1", Name: "Admin", Description: "Admin role", IsOwnedByOU: true},
			{ID: "r2", Name: "Viewer", Description: "Viewer role", IsReadOnly: true, IsOwnedByOU: true},
			{ID: "r3", Name: "Shared", IsReadOnly: true, IsOwnedByOU: false},
		}, roles)
	})

	t.Run("service error", func(t *testing.T) {
		service := NewRoleServiceInterfaceMock(t)
		service.On("GetRoleList", context.Background(), 10, 0, ouFilter).
			Return((*RoleList)(nil), &tidcommon.InternalServerError).Once()

		resolver := newOURoleResolver(service)
		roles, _, err := resolver.GetRoleListByOUID(context.Background(), "ou-1", 10, 0)

		require.Error(t, err)
		require.Nil(t, roles)
	})

	t.Run("empty results", func(t *testing.T) {
		service := NewRoleServiceInterfaceMock(t)
		service.On("GetRoleList", context.Background(), 10, 0, ouFilter).
			Return(&RoleList{Roles: []Role{}}, (*tidcommon.ServiceError)(nil)).Once()

		resolver := newOURoleResolver(service)
		roles, total, err := resolver.GetRoleListByOUID(context.Background(), "ou-1", 10, 0)

		require.NoError(t, err)
		require.Zero(t, total)
		require.NotNil(t, roles)
		require.Empty(t, roles)
	})
}
