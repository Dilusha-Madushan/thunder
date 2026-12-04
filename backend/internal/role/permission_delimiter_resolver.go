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

	resourcepkg "github.com/thunder-id/thunderid/internal/resource"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/security"
)

// permissionDelimiterResolver resolves the resource server's current matching mode.
type permissionDelimiterResolver struct {
	resourceService resourcepkg.ResourceServiceInterface
}

// newPermissionDelimiterResolver creates a resolver over the resource service.
func newPermissionDelimiterResolver(
	resourceService resourcepkg.ResourceServiceInterface,
) *permissionDelimiterResolver {
	return &permissionDelimiterResolver{resourceService: resourceService}
}

// resolve uses defaultDelimiter only for servers with hierarchy disabled.
// Missing or unreadable metadata preserves exact matching.
func (c *permissionDelimiterResolver) resolve(ctx context.Context, resourceServerID, defaultDelimiter string) string {
	if c == nil || c.resourceService == nil || resourceServerID == "" {
		return ""
	}
	delimiter := ""
	resourceServer, svcErr := c.resourceService.GetResourceServer(security.WithRuntimeContext(ctx), resourceServerID)
	if svcErr != nil || resourceServer == nil {
		log.GetLogger().With(log.String(log.LoggerKeyComponentName, loggerComponentName)).Debug(ctx,
			"Could not resolve the resource server delimiter; matching permissions exactly",
			log.String("resourceServerID", resourceServerID))
	} else if resourceServer.HierarchicalPermissions {
		delimiter = resourceServer.Delimiter
	} else {
		delimiter = defaultDelimiter
	}
	return delimiter
}

// resolveAll returns administrative delimiters, using legacy colon matching for disabled servers.
func (c *permissionDelimiterResolver) resolveAll(
	ctx context.Context, resourceServerIDs []string,
) map[string]string {
	if len(resourceServerIDs) == 0 {
		return nil
	}
	delimiters := make(map[string]string, len(resourceServerIDs))
	for _, resourceServerID := range resourceServerIDs {
		if delimiter := c.resolve(ctx, resourceServerID, security.DefaultPermissionDelimiter); delimiter != "" {
			delimiters[resourceServerID] = delimiter
		}
	}
	return delimiters
}
