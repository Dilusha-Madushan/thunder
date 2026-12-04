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

package inboundclientconfig

import (
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
)

type ConfigTestSuite struct {
	suite.Suite
}

func TestConfigTestSuite(t *testing.T) {
	suite.Run(t, new(ConfigTestSuite))
}

func (s *ConfigTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func (s *ConfigTestSuite) TestFromServerRuntimeReadsAllowPrivateAddresses() {
	for _, allow := range []bool{true, false} {
		config.ResetServerRuntime()
		cfg := &config.Config{}
		cfg.Server.AllowPrivateAddresses = allow
		s.Require().NoError(config.InitializeServerRuntime("", cfg))

		s.Equal(allow, FromServerRuntime().AllowPrivateAddresses)
	}
}
