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

package notificationconfig

import (
	"fmt"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/config"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
)

type NotificationConfigTestSuite struct {
	suite.Suite
}

func TestNotificationConfigTestSuite(t *testing.T) {
	suite.Run(t, new(NotificationConfigTestSuite))
}

func (s *NotificationConfigTestSuite) SetupTest() {
	config.ResetServerRuntime()
}

func (s *NotificationConfigTestSuite) TearDownTest() {
	config.ResetServerRuntime()
}

func (s *NotificationConfigTestSuite) TestFromServerRuntime() {
	for _, declarative := range []bool{true, false} {
		s.Run(fmt.Sprintf("declarative=%t", declarative), func() {
			config.ResetServerRuntime()
			cfg := &config.Config{
				Notification: config.NotificationConfig{OTP: config.OTPConfig{
					Length: 8, UseNumericOnly: new(false), ValidityPeriodSeconds: 300,
				}},
				JWT: engineconfig.JWTConfig{
					Issuer: "https://issuer.example.test", ValidityPeriod: 600,
				},
				DeclarativeResources: config.DeclarativeResources{Enabled: declarative},
			}
			s.Require().NoError(config.InitializeServerRuntime("/tmp/test-notification-config", cfg))

			result := FromServerRuntime()

			s.Equal(cfg.Notification.OTP, result.OTP)
			s.Equal(cfg.JWT, result.JWT)
			s.Equal(declarative, result.DeclarativeResourcesEnabled)
		})
	}
}
