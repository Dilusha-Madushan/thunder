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

package httpconnection

import (
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
)

type HTTPConnectionInitTestSuite struct {
	suite.Suite
}

func TestHTTPConnectionInitTestSuite(t *testing.T) {
	suite.Run(t, new(HTTPConnectionInitTestSuite))
}

func (s *HTTPConnectionInitTestSuite) SetupTest() {
	initStoreRuntime(s.T(), "", false)
}

func (s *HTTPConnectionInitTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func (s *HTTPConnectionInitTestSuite) TestStoreFollowsTheMode() {
	s.IsType(&fileBasedStore{}, initializeStore(serverconst.StoreModeDeclarative))
	s.IsType(&compositeStore{}, initializeStore(serverconst.StoreModeComposite))
	s.IsType(&httpConnectionStore{}, initializeStore(serverconst.StoreModeMutable))
}

func (s *HTTPConnectionInitTestSuite) TestAnUnknownStoreModeFailsStartup() {
	service, err := Initialize(config.HTTPConnectionConfig{Store: "file"}, nil, discardingBus{})

	s.Require().ErrorContains(err, `invalid http_connection store mode "file"`)
	s.Nil(service)
}

func (s *HTTPConnectionInitTestSuite) TestInitializeUsesTheResolvedStore() {
	service, err := Initialize(config.HTTPConnectionConfig{Store: "Declarative"}, nil, discardingBus{})

	s.Require().NoError(err)
	s.IsType(&fileBasedStore{}, service.(*httpConnectionService).store)
}
