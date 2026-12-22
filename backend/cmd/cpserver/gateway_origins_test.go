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

package main

import (
	"context"
	"testing"

	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/gateway"
	"github.com/thunder-id/thunderid/internal/system/deployment"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/tests/mocks/gatewaymock"
)

type GatewayOriginsTestSuite struct {
	suite.Suite
	gateways *gatewaymock.ServiceInterfaceMock
}

func TestGatewayOriginsTestSuite(t *testing.T) {
	suite.Run(t, new(GatewayOriginsTestSuite))
}

func (s *GatewayOriginsTestSuite) SetupTest() {
	s.gateways = gatewaymock.NewServiceInterfaceMock(s.T())
}

func (s *GatewayOriginsTestSuite) TestNameEachRegisteredGatewaysOrigin() {
	s.gateways.EXPECT().List(mock.Anything).Return([]gateway.Gateway{
		{BaseURL: "https://localhost:8090"},
		{BaseURL: "https://staging.example.com/thunderid/"},
		{BaseURL: "not a url"},
	}, nil).Once()
	origins := gatewayOrigins(s.gateways)

	s.Equal([]string{"https://localhost:8090", "https://staging.example.com"}, origins(context.Background()))
}

func (s *GatewayOriginsTestSuite) TestNameNoneWhenTheGatewaysCannotBeRead() {
	s.gateways.EXPECT().List(mock.Anything).Return(nil, &common.InternalServerError).Once()
	origins := gatewayOrigins(s.gateways)

	s.Empty(origins(context.Background()))
}

func (s *GatewayOriginsTestSuite) TestAreKeptBetweenReads() {
	s.gateways.EXPECT().List(mock.Anything).Return([]gateway.Gateway{{BaseURL: "https://localhost:8090"}}, nil).Once()
	origins := gatewayOrigins(s.gateways)

	origins(context.Background())
	origins(context.Background())
}

// Each deployment's origins are kept apart, so one deployment's gateways are never named to another's pages.
func (s *GatewayOriginsTestSuite) TestAreKeptPerDeployment() {
	first := deployment.WithID(context.Background(), "first")
	second := deployment.WithID(context.Background(), "second")
	s.gateways.EXPECT().List(first).Return([]gateway.Gateway{{BaseURL: "https://one.example.com"}}, nil).Once()
	s.gateways.EXPECT().List(second).Return([]gateway.Gateway{{BaseURL: "https://two.example.com"}}, nil).Once()
	origins := gatewayOrigins(s.gateways)

	s.Equal([]string{"https://one.example.com"}, origins(first))
	s.Equal([]string{"https://two.example.com"}, origins(second))
	s.Equal([]string{"https://one.example.com"}, origins(first))
}
