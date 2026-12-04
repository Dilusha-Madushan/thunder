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

// Package config holds authentication-specific configuration injected at initialization.
package config

import (
	"github.com/thunder-id/thunderid/internal/system/config"
)

// Config holds the authentication service configuration.
type Config struct {
	// DirectAPIEnabled controls whether the Direct API endpoints are registered.
	DirectAPIEnabled bool
	// DirectAuthSecret gates the Direct API endpoints. An empty value blocks them.
	DirectAuthSecret string
	// ProductName is the product name the authentication MCP tools name in their text.
	ProductName string
}

// FromServerRuntime builds a Config from the server runtime.
func FromServerRuntime() Config {
	runtime := config.GetServerRuntime()
	return Config{
		DirectAuthSecret: runtime.Config.Server.SecurityConfig.DirectAuthSecret,
		DirectAPIEnabled: runtime.Config.DirectAPI.IsEnabled(),
		ProductName:      runtime.Config.Server.ProductName,
	}
}
