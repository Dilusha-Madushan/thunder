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
	"github.com/thunder-id/thunderid/internal/system/security"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
)

// capabilitiesResponse is the body of a capabilities response.
type capabilitiesResponse struct {
	Scope     capabilityScope                           `json:"scope"`
	Resources map[security.ResourceType]map[string]bool `json:"resources"`
	Projects  projectCapabilities                       `json:"projects"`
}

// projectCapabilities says how the deployment uses projects: whether every resource of the types that need
// one must be created in a project.
type projectCapabilities struct {
	Required bool `json:"required"`
}

// capabilityScope says where the reported actions apply.
type capabilityScope struct {
	Type sysauthz.BoundaryType `json:"type"`
	OUID string                `json:"ouId,omitempty"`
}
