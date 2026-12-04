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

package attributeverification

import (
	"context"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
	"github.com/thunder-id/thunderid/tests/mocks/entitymock"
)

type InitTestSuite struct {
	suite.Suite
}

func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

// The service is built over the given entity type service, so a collected value is pinned by its schema.
func (s *InitTestSuite) TestInitializeBuildsTheService() {
	var provider providers.AttributeVerificationProvider = Initialize(
		entitymock.NewEntityServiceInterfaceMock(s.T()), contactSchema(s.T()), nil, nil)

	pin, svcErr := provider.PrepareAttributeVerification(context.Background(),
		pendingRequest("person", "workEmail", " User@Example.com "))

	s.Require().Nil(svcErr)
	s.Equal("User@example.com", pin.Value)
}
