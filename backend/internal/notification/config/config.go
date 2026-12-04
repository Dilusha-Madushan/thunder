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

// Package notificationconfig holds notification configuration injected at initialization.
package notificationconfig

import (
	"github.com/thunder-id/thunderid/internal/system/config"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
)

// Config holds configuration values required by notification services.
type Config struct {
	OTP                         config.OTPConfig
	JWT                         engineconfig.JWTConfig
	DeclarativeResourcesEnabled bool
}

// NotificationSectionConfig is the value of the "notification" server-config section.
type NotificationSectionConfig struct {
	// DefaultEmailSenderID names the sender used by server-sent email outside a flow.
	DefaultEmailSenderID string `json:"defaultEmailSenderId" yaml:"defaultEmailSenderId"`
}

// FromServerRuntime builds notification configuration from the global server runtime.
func FromServerRuntime() Config {
	runtime := config.GetServerRuntime()
	return Config{
		OTP:                         runtime.Config.Notification.OTP,
		JWT:                         runtime.Config.JWT,
		DeclarativeResourcesEnabled: runtime.Config.DeclarativeResources.Enabled,
	}
}
