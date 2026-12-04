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

// Package projectscope decides, for each resource type, whether a resource must be created in a project,
// and holds the project error codes other services match. It is apart from the project package, which
// only the Control Plane links.
package projectscope

import "github.com/thunder-id/thunderid/internal/system/security"

// projectRequired lists the resource types that must be created in a project on a deployment that serves
// projects. A type set to false may still be created without one while its clients migrate.
var projectRequired = map[security.ResourceType]bool{
	security.ResourceTypeApplication:             true,
	security.ResourceTypeAuthorizationDetailType: true,
	security.ResourceTypeAgent:                   true,
	security.ResourceTypeDesign:                  true,
	security.ResourceTypeFlow:                    true,
	security.ResourceTypeNotificationTemplate:    true,
	security.ResourceTypeOU:                      true,
	security.ResourceTypeVerifiableCredential:    true,
}

// ProjectRequired reports whether a resource of the given type must be created in a project.
func ProjectRequired(resourceType security.ResourceType) bool {
	return projectRequired[resourceType]
}
