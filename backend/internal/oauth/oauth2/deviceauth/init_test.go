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

package deviceauth

import (
	"context"
	"net/http"
	"testing"

	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/oauth/oauth2/discovery"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
	"github.com/thunder-id/thunderid/tests/mocks/oauth/oauth2/discoverymock"
)

// discardingBus accepts every event and keeps none, for tests the audit event does not matter to.
type discardingBus struct{}

func (discardingBus) Publish(context.Context, *eventbus.Event) error {
	return nil
}

type InitTestSuite struct {
	suite.Suite
}

func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

func (s *InitTestSuite) TestRegistersDeviceAuthorizationEndpoints() {
	discoveryService := discoverymock.NewDiscoveryServiceInterfaceMock(s.T())
	discoveryService.EXPECT().GetOAuth2AuthorizationServerMetadata(mock.Anything).
		Return(&discovery.OAuth2AuthorizationServerMetadata{Issuer: "https://id.example.com"})

	mux := http.NewServeMux()
	registerRoutes(mux, NewDeviceAuthHandlerInterfaceMock(s.T()), nil, nil, nil, discoveryService, nil, nil,
		engineconfig.ClientAssertionConfig{}, 0, discardingBus{})

	for _, tc := range []struct {
		method string
		path   string
	}{
		{method: http.MethodPost, path: "/oauth2/device-authorize"},
		{method: http.MethodOptions, path: "/oauth2/device-authorize"},
	} {
		request, err := http.NewRequestWithContext(
			context.Background(), tc.method, "https://id.example.com"+tc.path, nil)
		s.Require().NoError(err)
		_, pattern := mux.Handler(request)
		s.NotEmpty(pattern, "%s %s route was not registered", tc.method, tc.path)
	}
}
