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

// Package clientip resolves the IP address of the client behind a request.
//
// Behind a reverse proxy the connecting address is the proxy's, so the client IP is read from the
// header the proxy reports it in. A header is only read when the connecting address is in a
// configured trusted proxy's range, since any other caller could write it. The resolved IP is for
// display and logging, never for a security decision.
package clientip

import (
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
)

// Initialize parses the trusted proxies and returns a ResolverInterface over them.
func Initialize(proxies []engineconfig.TrustedProxyConfig) (ResolverInterface, error) {
	r, err := newResolver(proxies)
	if err != nil {
		return nil, err
	}
	return r, nil
}
