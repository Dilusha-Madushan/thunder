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

package cimd

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
	syshttp "github.com/thunder-id/thunderid/internal/system/http"
)

type InitTestSuite struct {
	suite.Suite
}

func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

func (s *InitTestSuite) SetupTest() {
	config.ResetServerRuntime()
	s.Require().NoError(config.InitializeServerRuntime("/tmp/test", &config.Config{}))
}

func (s *InitTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func (s *InitTestSuite) TestInitialize() {
	mux := http.NewServeMux()

	svc := Initialize(mux, syshttp.Initialize(false))

	s.Require().NotNil(svc)
	options := httptest.NewRecorder()
	mux.ServeHTTP(options, httptest.NewRequest(http.MethodOptions, "/cimd/preview", nil))
	s.Equal(http.StatusNoContent, options.Code)

	preview := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodPost, "/cimd/preview",
		strings.NewReader(`{"clientId":"http://client.example.com/client.json"}`))
	req.Header.Set("Content-Type", "application/json")
	mux.ServeHTTP(preview, req)
	s.Equal(http.StatusBadRequest, preview.Code)
	s.Contains(preview.Body.String(), ErrorInvalidClientID.Code)
}
