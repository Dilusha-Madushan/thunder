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

package oauth

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/suite"

	oauthconfig "github.com/thunder-id/thunderid/internal/oauth/config"
)

type InitTestSuite struct {
	suite.Suite
}

func TestInitTestSuite(t *testing.T) {
	suite.Run(t, new(InitTestSuite))
}

// The OAuth services audit every token request, revocation and refused client on the bus, so they are
// never built without one, and no route is registered.
func (s *InitTestSuite) TestInitialize_RefusesANilEventBus() {
	mux := http.NewServeMux()

	validator, dispatcher, err := Initialize(mux, nil, nil, nil, nil, nil, nil, nil, nil, nil, nil, nil, nil, nil,
		nil, nil, nil, nil, nil, nil, nil, nil, nil, nil, nil, oauthconfig.Config{}, nil, nil, nil)

	s.ErrorIs(err, errNilEventBus)
	s.Nil(validator)
	s.Nil(dispatcher)
	_, pattern := mux.Handler(httptest.NewRequest(http.MethodPost, "/oauth2/token", nil))
	s.Empty(pattern)
}
