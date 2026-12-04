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

package resource

import (
	"context"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/security"
	"github.com/thunder-id/thunderid/internal/system/utils"
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// emptyResourceServerList answers a list the caller may see nothing of.
func emptyResourceServerList(limit, offset int, extraQuery string) *ResourceServerList {
	return &ResourceServerList{
		ResourceServers: []providers.ResourceServer{},
		StartIndex:      offset + 1,
		Links:           utils.BuildPaginationLinks("/resource-servers", limit, offset, 0, extraQuery),
	}
}

// GetDeclaredPermissions lists covered resource permissions and resource-owned actions in one batch.
func (rs *resourceService) GetDeclaredPermissions(
	ctx context.Context, resourceServerID string, roots []string,
) ([]string, *tidcommon.ServiceError) {
	if len(roots) == 0 {
		return nil, nil
	}
	server, svcErr := rs.validateAndGetResourceServer(ctx, resourceServerID, security.ActionReadResourceServer)
	if svcErr != nil {
		return nil, svcErr
	}
	delimiter := ""
	if server.HierarchicalPermissions {
		delimiter = server.Delimiter
	}
	permissions, err := rs.resourceStore.GetDeclaredPermissions(ctx, resourceServerID, roots, delimiter)
	if err != nil {
		rs.logger.Error(ctx, "Failed to list declared permissions", log.Error(err))
		return nil, &tidcommon.InternalServerError
	}
	return permissions, nil
}
