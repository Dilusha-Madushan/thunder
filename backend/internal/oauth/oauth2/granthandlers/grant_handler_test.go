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

package granthandlers

import (
	"errors"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/oauth/oauth2/constants"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/tokenservice"
	"github.com/thunder-id/thunderid/internal/system/log"
)

type GrantHandlerTestSuite struct {
	suite.Suite
}

func TestGrantHandlerTestSuite(t *testing.T) {
	suite.Run(t, new(GrantHandlerTestSuite))
}

func (suite *GrantHandlerTestSuite) TestTokenBuildErrorResponse() {
	t := suite.T()
	logger := log.GetLogger()
	ended := tokenBuildErrorResponse(t.Context(), logger,
		errors.Join(errors.New("wrapped"), tokenservice.ErrIssuanceRefused), "Failed to generate token")
	assert.Equal(t, constants.ErrorInvalidGrant, ended.Error)
	assert.NotContains(t, ended.ErrorDescription, "lifespan")

	other := tokenBuildErrorResponse(t.Context(), logger, errors.New("signing failed"), "Failed to generate token")
	assert.Equal(t, constants.ErrorServerError, other.Error)
	assert.Equal(t, "Failed to generate token", other.ErrorDescription)
}
