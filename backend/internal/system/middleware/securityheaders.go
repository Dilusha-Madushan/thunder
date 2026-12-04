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
	"crypto/rand"
	"encoding/base64"
	"net/http"
	"strings"

	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	sysContext "github.com/thunder-id/thunderid/internal/system/context"
	"github.com/thunder-id/thunderid/internal/system/csp"
)

// cspAppPathPrefixes are the only paths CSP is emitted for: the Gate and Console apps, the only
// responses that render as documents a browser enforces CSP against. Everything else (API, OAuth2) is
// JSON or a redirect, where a CSP header would be inert.
var cspAppPathPrefixes = []string{"/gate/", "/console/"}

// SecurityHeadersMiddleware applies X-Frame-Options: DENY to every response and the deny-first
// Content-Security-Policy to Gate and Console responses. The effective CSP policy is resolved per
// request from the csp server-config section, falling back to the deny-first baseline in report-only
// mode when unset. X-Frame-Options stays global since, unlike CSP, it has no report-only mode.
//
// A fresh nonce is generated per request and both embedded in the CSP header's style-src-elem
// directive and stored in the request context, so a downstream handler (serveIndex) can render it
// into the HTML response for the frontend to apply to its own inline <style> tags.
func SecurityHeadersMiddleware() func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set(serverconst.XFrameOptionsHeaderName, serverconst.XFrameOptionsDeny)

			if isCSPAppPath(r.URL.Path) {
				nonce := generateNonce()
				r = r.WithContext(sysContext.WithCSPNonce(r.Context(), nonce))
				policy := csp.Resolve(r.Context())
				w.Header().Set(policy.HeaderName(), policy.HeaderValue(r.URL.Path, nonce))
			}

			next.ServeHTTP(w, r)
		})
	}
}

// isCSPAppPath reports whether path belongs to the Gate or Console application.
func isCSPAppPath(path string) bool {
	for _, prefix := range cspAppPathPrefixes {
		if strings.HasPrefix(path, prefix) {
			return true
		}
	}
	return false
}

// generateNonce returns a fresh base64-encoded random value for the CSP nonce. It must be
// regenerated for every response, never reused, so a leaked nonce from one response cannot
// authorize content in another.
func generateNonce() string {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		panic(err)
	}
	return base64.RawURLEncoding.EncodeToString(buf)
}
