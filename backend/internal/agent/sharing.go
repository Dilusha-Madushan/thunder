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

package agent

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

	"github.com/thunder-id/thunderid/internal/sharing"
	"github.com/thunder-id/thunderid/internal/system/security"
)

// agentSharingType is the sharing framework's identifier for agents.
const agentSharingType sharing.ResourceType = resourceTypeAgent

// agentSharingDeclaration is how an agent participates in sharing. An agent is shared only through the
// resource file that declares it.
type agentSharingDeclaration struct {
	service AgentServiceInterface
}

// newAgentSharingDeclaration returns the declaration registered with the sharing framework.
func newAgentSharingDeclaration(service AgentServiceInterface) *agentSharingDeclaration {
	return &agentSharingDeclaration{service: service}
}

// ResourceType identifies agents to the sharing framework.
func (d *agentSharingDeclaration) ResourceType() sharing.ResourceType {
	return agentSharingType
}

// Fields declares nothing, so a policy carries no overlay rules for an agent.
func (d *agentSharingDeclaration) Fields() []sharing.FieldDeclaration {
	return nil
}

// OwningOUID returns the organization unit that owns an agent.
func (d *agentSharingDeclaration) OwningOUID(
	ctx context.Context, resourceID string,
) (string, *tidcommon.ServiceError) {
	a, svcErr := d.service.GetAgent(security.WithRuntimeContext(ctx), resourceID, false)
	if svcErr != nil {
		return "", svcErr
	}
	return a.OUID, nil
}
