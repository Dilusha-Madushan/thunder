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

package capability

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/middleware"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
)

// Initialize registers the capabilities route, answered by the server's system authorization service.
func Initialize(mux *http.ServeMux, authzService sysauthz.SystemAuthorizationServiceInterface,
	projectsRequired bool) {
	registerRoutes(mux, newCapabilityHandler(newCapabilityService(authzService, projectsRequired)))
}

// registerRoutes registers the capabilities route and its CORS preflight.
func registerRoutes(mux *http.ServeMux, handler *capabilityHandler) {
	opts := middleware.CORSOptions{
		AllowedMethods:   []string{"GET"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}

	mux.HandleFunc(middleware.WithCORS("GET /capabilities", handler.HandleCapabilitiesGetRequest, opts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS /capabilities",
		func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusNoContent)
		}, opts))
}
