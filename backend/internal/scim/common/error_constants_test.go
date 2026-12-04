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

package common

import (
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/stretchr/testify/suite"
)

// ErrorConstantsTestSuite groups the tests in error_constants_test.go.
type ErrorConstantsTestSuite struct {
	suite.Suite
}

// TestErrorConstantsTestSuite runs ErrorConstantsTestSuite.
func TestErrorConstantsTestSuite(t *testing.T) {
	suite.Run(t, new(ErrorConstantsTestSuite))
}

// TestNewMissingRequiredAttributesError tests New Missing Required Attributes Error.
func (suite *ErrorConstantsTestSuite) TestNewMissingRequiredAttributesError() {
	t := suite.T()
	svcErr := NewMissingRequiredAttributesError("employee", []string{"department", "employee_id"})

	require.Equal(t, ErrorSchemaValidationFailed.Code, svcErr.Code)
	require.Equal(t, ErrorSchemaValidationFailed.Type, svcErr.Type)
	require.Contains(t, svcErr.ErrorDescription.DefaultValue, `"employee"`)
	require.Contains(t, svcErr.ErrorDescription.DefaultValue, "department, employee_id")
}

// TestNewUndeclaredAttributesError tests New Undeclared Attributes Error.
func (suite *ErrorConstantsTestSuite) TestNewUndeclaredAttributesError() {
	t := suite.T()
	svcErr := NewUndeclaredAttributesError("employee", []string{"extra1", "extra2"})

	require.Equal(t, ErrorSchemaValidationFailed.Code, svcErr.Code)
	require.Equal(t, ErrorSchemaValidationFailed.Type, svcErr.Type)
	require.Contains(t, svcErr.ErrorDescription.DefaultValue, `"employee"`)
	require.Contains(t, svcErr.ErrorDescription.DefaultValue, "extra1, extra2")
}
