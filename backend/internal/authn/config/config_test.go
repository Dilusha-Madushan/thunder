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

package config

import (
	"testing"

	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
)

type ConfigTestSuite struct {
	suite.Suite
}

func TestConfigTestSuite(t *testing.T) {
	suite.Run(t, new(ConfigTestSuite))
}

func (s *ConfigTestSuite) SetupTest() {
	config.ResetServerRuntime()
}

func (s *ConfigTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func (s *ConfigTestSuite) initRuntime(cfg *config.Config) {
	s.Require().NoError(config.InitializeServerRuntime(s.T().TempDir(), cfg))
}

func (s *ConfigTestSuite) TestFromServerRuntime() {
	enabled := true
	s.initRuntime(&config.Config{
		Server: engineconfig.ServerConfig{
			ProductName:    "Acme IAM",
			SecurityConfig: engineconfig.SecurityConfig{DirectAuthSecret: "test-secret"},
		},
		DirectAPI: config.DirectAPIConfig{Enabled: &enabled},
	})

	result := FromServerRuntime()

	s.Equal("test-secret", result.DirectAuthSecret)
	s.True(result.DirectAPIEnabled)
	s.Equal("Acme IAM", result.ProductName)
}

func (s *ConfigTestSuite) TestFromServerRuntime_DirectAPIDisabled() {
	disabled := false
	s.initRuntime(&config.Config{DirectAPI: config.DirectAPIConfig{Enabled: &disabled}})

	s.False(FromServerRuntime().DirectAPIEnabled)
}

func (s *ConfigTestSuite) TestFromServerRuntime_Unset() {
	s.initRuntime(&config.Config{})

	result := FromServerRuntime()

	s.Empty(result.DirectAuthSecret)
	s.False(result.DirectAPIEnabled, "unset falls back to false; default.json supplies true")
}
