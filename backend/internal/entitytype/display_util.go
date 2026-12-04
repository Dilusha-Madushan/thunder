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

package entitytype

import (
	"context"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/utils"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// ResolveDisplayAttributePaths collects the unique entity type handles and resolves their display
// attribute paths within the given category. Returns nil if there are no types to resolve or if the
// lookup fails, so that callers fall back to the entity ID.
func ResolveDisplayAttributePaths(
	ctx context.Context, category TypeCategory, typeHandles []string, schemaService EntityTypeServiceInterface,
	logger *log.Logger,
) map[string]string {
	if schemaService == nil || len(typeHandles) == 0 {
		return nil
	}

	uniqueTypes := utils.UniqueNonEmptyStrings(typeHandles)
	if len(uniqueTypes) == 0 {
		return nil
	}

	displayPaths, svcErr := schemaService.GetDisplayAttributesByHandles(ctx, category, uniqueTypes)
	if svcErr != nil {
		if logger != nil {
			logger.Warn(ctx, "Failed to resolve display attribute paths, skipping display resolution",
				log.Any("error", svcErr))
		}
		return nil
	}

	return displayPaths
}

// ResolveEntityDisplays resolves the display value of each user and agent entity, keyed by entity ID.
// Display paths are looked up once per category, so a failure in one category leaves the other intact.
// Entities of other categories are not included.
func ResolveEntityDisplays(
	ctx context.Context, entities []providers.Entity, schemaService EntityTypeServiceInterface, logger *log.Logger,
) map[string]string {
	typeHandles := map[TypeCategory][]string{}
	for _, e := range entities {
		if category, ok := typeCategoryOf(e.Category); ok {
			typeHandles[category] = append(typeHandles[category], e.Type)
		}
	}

	displayPaths := make(map[TypeCategory]map[string]string, len(typeHandles))
	for category, handles := range typeHandles {
		displayPaths[category] = ResolveDisplayAttributePaths(ctx, category, handles, schemaService, logger)
	}

	displays := make(map[string]string, len(entities))
	for _, e := range entities {
		if category, ok := typeCategoryOf(e.Category); ok {
			displays[e.ID] = utils.ResolveDisplay(e.ID, e.Type, e.Attributes, displayPaths[category])
		}
	}

	return displays
}

func typeCategoryOf(category providers.EntityCategory) (TypeCategory, bool) {
	switch category {
	case providers.EntityCategoryUser:
		return TypeCategoryUser, true
	case providers.EntityCategoryAgent:
		return TypeCategoryAgent, true
	default:
		return "", false
	}
}
