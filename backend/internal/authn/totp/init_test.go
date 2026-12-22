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

package totp

import (
	"testing"

	"github.com/stretchr/testify/suite"

	authnconfig "github.com/thunder-id/thunderid/internal/authn/config"
	"github.com/thunder-id/thunderid/tests/mocks/crypto/cryptomock"
	"github.com/thunder-id/thunderid/tests/mocks/entitymock"
	"github.com/thunder-id/thunderid/tests/mocks/entitytypemock"
	"github.com/thunder-id/thunderid/tests/mocks/runtimestoreprovidermock"
)

type InitTestSuite struct {
	suite.Suite
}

func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

func (s *InitTestSuite) TestInitialize() {
	svc := Initialize(entitymock.NewEntityServiceInterfaceMock(s.T()),
		entitytypemock.NewEntityTypeServiceInterfaceMock(s.T()),
		runtimestoreprovidermock.NewRuntimeStoreProviderMock(s.T()),
		cryptomock.NewRuntimeCryptoProviderMock(s.T()), authnconfig.TOTPConfig{})

	s.IsType(&totpService{}, svc)
}
