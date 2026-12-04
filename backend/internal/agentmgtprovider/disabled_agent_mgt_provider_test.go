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
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type DisabledAgentMgtProviderTestSuite struct {
	suite.Suite
	provider providers.AgentMgtProvider
}

func (suite *DisabledAgentMgtProviderTestSuite) SetupTest() {
	suite.provider = NewDisabledAgentMgtProvider()
}

func TestDisabledAgentMgtProviderTestSuite(t *testing.T) {
	suite.Run(t, new(DisabledAgentMgtProviderTestSuite))
}

// A deployment that disables the provider must not provision agents from the runtime, and the
// caller must be told why rather than receiving a generic failure.
func (suite *DisabledAgentMgtProviderTestSuite) TestCreateAgentIsRejected() {
	resp, svcErr := suite.provider.CreateAgent(context.Background(), &providers.Agent{
		Owner: testAgentOwner(),
	})

	suite.Nil(resp)
	suite.NotNil(svcErr)
	suite.Equal(ErrorAgentProvisioningDisabled.Code, svcErr.Code)
}
