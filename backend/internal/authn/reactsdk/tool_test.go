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

package reactsdk

import (
	"context"
	"testing"

	"github.com/modelcontextprotocol/go-sdk/mcp"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/suite"
)

type ReactSDKToolsTestSuite struct {
	suite.Suite
	tools *reactSDKTools
}

func TestReactSDKToolsTestSuite(t *testing.T) {
	suite.Run(t, new(ReactSDKToolsTestSuite))
}

func (suite *ReactSDKToolsTestSuite) SetupTest() {
	suite.tools = &reactSDKTools{productName: "Acme IAM"}
}

func (suite *ReactSDKToolsTestSuite) TestIntegrateReactSDK() {
	input := integrateReactSDKInput{
		ServerURL: "https://thunder.example.com",
	}

	result, output, err := suite.tools.integrateReactSDK(context.Background(), nil, input)

	assert.NoError(suite.T(), err)
	assert.Nil(suite.T(), result)
	assert.Contains(suite.T(), output.Instructions, "https://thunder.example.com")
	assert.Contains(suite.T(), output.CodeSnippets, "https://thunder.example.com")
}

func (suite *ReactSDKToolsTestSuite) TestIntegrateReactSDK_Defaults() {
	// Empty input to trigger defaults
	input := integrateReactSDKInput{}

	result, output, err := suite.tools.integrateReactSDK(context.Background(), nil, input)

	assert.NoError(suite.T(), err)
	assert.Nil(suite.T(), result)
	// Should contain the default URL
	assert.Contains(suite.T(), output.Instructions, "https://localhost:8090")
	assert.Contains(suite.T(), output.CodeSnippets, "https://localhost:8090")
}

func (suite *ReactSDKToolsTestSuite) TestIntegrateReactSDK_NamesToolsWithoutPrefix() {
	_, output, err := suite.tools.integrateReactSDK(context.Background(), nil, integrateReactSDKInput{})

	assert.NoError(suite.T(), err)
	assert.NotContains(suite.T(), output.Instructions, "thunderid_")
	assert.Contains(suite.T(), output.Instructions, "`update_application`")
}

func (suite *ReactSDKToolsTestSuite) TestIntegrateReactSDK_NamesConfiguredProduct() {
	_, output, err := suite.tools.integrateReactSDK(context.Background(), nil, integrateReactSDKInput{})

	assert.NoError(suite.T(), err)
	assert.Contains(suite.T(), output.Instructions, "# Acme IAM Authentication – React Integration Instructions")
	assert.NotContains(suite.T(), output.Instructions, productNamePlaceholder)
}

func (suite *ReactSDKToolsTestSuite) TestRegisterTools() {
	server := mcp.NewServer(&mcp.Implementation{
		Name:    "test-server",
		Version: "1.0.0",
	}, nil)

	RegisterTools(server, "Acme IAM")

	ctx := context.Background()
	serverTransport, clientTransport := mcp.NewInMemoryTransports()
	_, err := server.Connect(ctx, serverTransport, nil)
	suite.Require().NoError(err)
	session, err := mcp.NewClient(&mcp.Implementation{Name: "test-client", Version: "1.0.0"}, nil).
		Connect(ctx, clientTransport, nil)
	suite.Require().NoError(err)
	defer func() { _ = session.Close() }()
	tools, err := session.ListTools(ctx, nil)
	suite.Require().NoError(err)

	suite.Require().Len(tools.Tools, 1)
	suite.Equal("integrate_react_sdk", tools.Tools[0].Name)
	suite.True(tools.Tools[0].Annotations.ReadOnlyHint, "the tool only returns instructions")
}
