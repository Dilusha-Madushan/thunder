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
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/constants"
)

// RequestTestSuite groups the tests in request_test.go.
type RequestTestSuite struct {
	suite.Suite
}

// TestRequestTestSuite runs RequestTestSuite.
func TestRequestTestSuite(t *testing.T) {
	suite.Run(t, new(RequestTestSuite))
}

// TestParseSCIMPagination tests Parse SCIM Pagination.
func (suite *RequestTestSuite) TestParseSCIMPagination() {
	t := suite.T()
	t.Run("ValidParams", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/scim/v2/Users?startIndex=5&count=20", nil)
		start, count := ParseSCIMPaginationQueryParams(req)
		require.Equal(t, 5, start)
		require.Equal(t, 20, count)
	})

	t.Run("MissingParamsUseDefaults", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/scim/v2/Users?startIndex=invalid", nil)
		start, count := ParseSCIMPaginationQueryParams(req)
		require.Equal(t, 1, start)
		require.Equal(t, constants.DefaultPageSize, count)
	})

	t.Run("NegativeCountInterpretedAsZero", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/scim/v2/Users?count=-10", nil)
		_, count := ParseSCIMPaginationQueryParams(req)
		require.Equal(t, 0, count)
	})

	t.Run("ExplicitZeroCountPreserved", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/scim/v2/Users?count=0", nil)
		_, count := ParseSCIMPaginationQueryParams(req)
		require.Equal(t, 0, count)
	})

	t.Run("ClampedCount", func(t *testing.T) {
		count := 500
		start, resolved := NormalizeSCIMPagination(0, &count)
		require.Equal(t, 1, start)
		require.Equal(t, 100, resolved)
	})

	t.Run("NilCountUsesDefault", func(t *testing.T) {
		start, count := NormalizeSCIMPagination(0, nil)
		require.Equal(t, 1, start)
		require.Equal(t, constants.DefaultPageSize, count)
	})
}
