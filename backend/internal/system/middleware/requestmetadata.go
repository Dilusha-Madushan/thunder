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

package middleware

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/clientip"
	sysContext "github.com/thunder-id/thunderid/internal/system/context"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
)

// RequestMetadataMiddleware puts the client metadata of each request on its context: the client IP
// resolved from the trusted proxies, and the User-Agent. The session and the access log read the same
// value on every path. The client IP is set even when it is just the connecting address, so no reader
// reads RemoteAddr itself.
//
// The trusted proxies are parsed once here, and an invalid entry is returned as an error.
func RequestMetadataMiddleware(proxies []engineconfig.TrustedProxyConfig) (func(http.Handler) http.Handler, error) {
	resolver, err := clientip.Initialize(proxies)
	if err != nil {
		return nil, err
	}
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			r = r.WithContext(sysContext.WithRequestMetadata(r.Context(), sysContext.RequestMetadata{
				ClientIP:  resolver.Resolve(r),
				UserAgent: r.UserAgent(),
			}))
			next.ServeHTTP(w, r)
		})
	}, nil
}
