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

package httpauth

import (
	"testing"

	"github.com/stretchr/testify/suite"
)

type EndpointTestSuite struct {
	suite.Suite
}

func TestEndpointTestSuite(t *testing.T) {
	suite.Run(t, new(EndpointTestSuite))
}

func (s *EndpointTestSuite) TestValidHost() {
	for _, host := range []string{"risk.example.com", "localhost", "risk-engine", "my_service", "10.0.0.1",
		"::1", "risk.example.com."} {
		s.True(isValidHost(host), host)
	}
	for _, host := range []string{"", "risk..example.com", "-risk.com", "risk-.com", "risk example.com",
		"rïsk.com", "fe80::1%en0", ".risk.com"} {
		s.False(isValidHost(host), host)
	}
}

func (s *EndpointTestSuite) TestParseEndpointURL() {
	for _, raw := range []string{"https://risk.example.com/process", "http://localhost:8080", "https://[::1]:443"} {
		_, ok := ParseEndpointURL(raw)
		s.True(ok, raw)
	}
	for _, raw := range []string{"ftp://risk.example.com", "https://user:pw@risk.example.com", "https://risk.com:0",
		"https://risk.com:70000", "https://risk.com:port", "https://", "/relative", "https://bad host"} {
		_, ok := ParseEndpointURL(raw)
		s.False(ok, raw)
	}
}

func (s *EndpointTestSuite) TestIsLoopbackHost() {
	for _, host := range []string{"localhost", "LocalHost", "127.0.0.1", "127.1.2.3", "::1"} {
		s.True(IsLoopbackHost(host), host)
	}
	for _, host := range []string{"example.com", "10.0.0.1", ""} {
		s.False(IsLoopbackHost(host), host)
	}
}
