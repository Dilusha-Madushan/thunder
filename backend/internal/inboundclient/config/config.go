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

// Package inboundclientconfig holds the configuration the inbound client service reads.
package inboundclientconfig

import "github.com/thunder-id/thunderid/internal/system/config"

// Config is the configuration of the inbound client service.
type Config struct {
	// AllowPrivateAddresses is server.allow_private_addresses, which decides whether a back-channel
	// logout URI may name a private host.
	AllowPrivateAddresses bool
}

// FromServerRuntime reads the configuration from the server runtime.
func FromServerRuntime() Config {
	return Config{AllowPrivateAddresses: config.GetServerRuntime().Config.Server.AllowPrivateAddresses}
}
