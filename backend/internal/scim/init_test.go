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

package scim

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/stretchr/testify/suite"

	scimconfig "github.com/thunder-id/thunderid/internal/scim/config"
)

// InitTestSuite groups the tests in init_test.go.
type InitTestSuite struct {
	suite.Suite
}

// TestInitTestSuite runs InitTestSuite.
func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

// TestInitialize_RegistersDiscoveryRoutes tests Initialize for Registers Discovery Routes.
func (suite *InitTestSuite) TestInitialize_RegistersDiscoveryRoutes() {
	t := suite.T()
	mux := http.NewServeMux()
	Initialize(mux, nil, nil, nil, scimconfig.SCIMConfig{})
	tests := []struct {
		method string
		path   string
	}{
		{method: http.MethodGet, path: "/scim/v2/ServiceProviderConfig"},
		{method: http.MethodGet, path: "/scim/v2/Schemas"},
		{method: http.MethodGet, path: "/scim/v2/ResourceTypes"},
	}
	for _, tc := range tests {
		req := httptest.NewRequest(tc.method, tc.path, nil)
		_, pattern := mux.Handler(req)
		if pattern == "" {
			t.Fatalf("expected route to be registered for %s %s", tc.method, tc.path)
		}
	}

	// Verify OPTIONS endpoints returning 204 No Content
	optionsPaths := []string{
		"/scim/v2/ServiceProviderConfig",
		"/scim/v2/Schemas",
		"/scim/v2/Schemas/some-schema-urn",
		"/scim/v2/ResourceTypes",
		"/scim/v2/ResourceTypes/some-resource-id",
		"/scim/v2/Users",
		"/scim/v2/Users/some-user-id",
		"/scim/v2/Groups",
		"/scim/v2/Groups/some-group-id",
	}
	for _, path := range optionsPaths {
		req := httptest.NewRequest(http.MethodOptions, path, nil)
		rr := httptest.NewRecorder()
		mux.ServeHTTP(rr, req)
		require.Equal(t, http.StatusNoContent, rr.Code, "expected 204 for OPTIONS on path: %s", path)
	}
}
