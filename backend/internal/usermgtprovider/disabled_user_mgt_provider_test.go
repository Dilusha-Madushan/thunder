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

package usermgtprovider

import (
	"context"
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type DisabledUserMgtProviderTestSuite struct {
	suite.Suite
	provider providers.UserMgtProvider
}

func (suite *DisabledUserMgtProviderTestSuite) SetupTest() {
	suite.provider = NewDisabledUserMgtProvider()
}

func TestDisabledUserMgtProviderTestSuite(t *testing.T) {
	suite.Run(t, new(DisabledUserMgtProviderTestSuite))
}

// A deployment that disables the provider must not provision users from the runtime, and the caller
// must be told why rather than receiving a generic failure.
func (suite *DisabledUserMgtProviderTestSuite) TestCreateUserIsRejected() {
	resp, svcErr := suite.provider.CreateUser(context.Background(), &providers.User{
		OUID: testUserOUID,
		Type: testUserType,
	})

	suite.Nil(resp)
	suite.NotNil(svcErr)
	suite.Equal(ErrorUserProvisioningDisabled.Code, svcErr.Code)
}

func (suite *DisabledUserMgtProviderTestSuite) TestUpdateUserCredentialsIsRejected() {
	svcErr := suite.provider.UpdateUserCredentials(context.Background(), testUserID,
		json.RawMessage(`{"password":"Rotated@123"}`))

	suite.NotNil(svcErr)
	suite.Equal(ErrorUserManagementDisabled.Code, svcErr.Code)
}

func (suite *DisabledUserMgtProviderTestSuite) TestCredentialInvalidationIsRejected() {
	svcErr := suite.provider.ValidateRemoveUserCredential(context.Background(), testUserID, "password")
	suite.Require().NotNil(svcErr)
	suite.Equal(ErrorUserManagementDisabled.Code, svcErr.Code)

	marker, svcErr := suite.provider.RemoveUserCredential(context.Background(), testUserID, "password")
	suite.Empty(marker)
	suite.Require().NotNil(svcErr)
	suite.Equal(ErrorUserManagementDisabled.Code, svcErr.Code)

	current, svcErr := suite.provider.IsUserCredentialUnchangedSince(context.Background(), testUserID, "m")
	suite.False(current)
	suite.Require().NotNil(svcErr)
	suite.Equal(ErrorUserManagementDisabled.Code, svcErr.Code)
}
