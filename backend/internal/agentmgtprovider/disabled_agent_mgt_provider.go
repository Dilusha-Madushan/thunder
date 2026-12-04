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

package agentmgtprovider

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// disabledAgentMgtProvider is an agent provider that rejects all operations.
type disabledAgentMgtProvider struct{}

// NewDisabledAgentMgtProvider creates an agent provider that rejects every operation. It is the
// fallback for deployments and embedders that do not provision agents from the runtime.
func NewDisabledAgentMgtProvider() providers.AgentMgtProvider {
	return &disabledAgentMgtProvider{}
}

func (p *disabledAgentMgtProvider) CreateAgent(
	_ context.Context, _ *providers.Agent,
) (*providers.Agent, *tidcommon.ServiceError) {
	return nil, &ErrorAgentProvisioningDisabled
}
