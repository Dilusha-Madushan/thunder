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
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/tests/mocks/agentmock"
)

type InitAgentMgtProviderTestSuite struct {
	suite.Suite
	mockAgentService *agentmock.AgentServiceInterfaceMock
}

func (suite *InitAgentMgtProviderTestSuite) SetupTest() {
	suite.mockAgentService = agentmock.NewAgentServiceInterfaceMock(suite.T())
}

func (suite *InitAgentMgtProviderTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func TestInitAgentMgtProviderTestSuite(t *testing.T) {
	suite.Run(t, new(InitAgentMgtProviderTestSuite))
}

func (suite *InitAgentMgtProviderTestSuite) initRuntimeWithProviderType(providerType string) {
	testConfig := &config.Config{
		Database: config.DatabaseConfig{
			Config: config.DataSource{
				Type:   "sqlite",
				SQLite: config.SQLiteDataSource{Path: ":memory:"},
			},
			RuntimeTransient: config.DataSource{
				Type:   "sqlite",
				SQLite: config.SQLiteDataSource{Path: ":memory:"},
			},
		},
		AgentMgtProvider: config.AgentMgtProviderConfig{Type: providerType},
	}
	suite.Require().NoError(config.InitializeServerRuntime("test", testConfig))
}

func (suite *InitAgentMgtProviderTestSuite) TestDisabledTypeYieldsDisabledProvider() {
	suite.initRuntimeWithProviderType("disabled")

	provider := Initialize(suite.mockAgentService)

	suite.IsType(&disabledAgentMgtProvider{}, provider)
}

// Deployments with no agent_provider block must keep provisioning available.
func (suite *InitAgentMgtProviderTestSuite) TestEmptyTypeYieldsDefaultProvider() {
	suite.initRuntimeWithProviderType("")

	provider := Initialize(suite.mockAgentService)

	suite.IsType(&defaultAgentMgtProvider{}, provider)
}

// An unrecognized type must fall back to the default provider rather than yielding a nil provider
// that would panic on first use.
func (suite *InitAgentMgtProviderTestSuite) TestUnknownTypeYieldsDefaultProvider() {
	suite.initRuntimeWithProviderType("not-a-provider-type")

	provider := Initialize(suite.mockAgentService)

	suite.IsType(&defaultAgentMgtProvider{}, provider)
}
