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

// Package scim implements the SCIM v2.0 API endpoints for ThunderID,
// following RFC 7643 and RFC 7644. It is the composition root that wires the
// discovery, users, and groups packages together and registers
// all /scim/v2 routes.
package scim

import (
	"net/http"
	"time"

	"github.com/thunder-id/thunderid/internal/entitytype"
	"github.com/thunder-id/thunderid/internal/group"
	scim "github.com/thunder-id/thunderid/internal/scim/common"
	scimconfig "github.com/thunder-id/thunderid/internal/scim/config"
	"github.com/thunder-id/thunderid/internal/scim/discovery"
	"github.com/thunder-id/thunderid/internal/scim/groups"
	"github.com/thunder-id/thunderid/internal/scim/users"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/middleware"
	"github.com/thunder-id/thunderid/internal/user"
)

var scimServerStartTime = time.Now().UTC().Format(time.RFC3339)

// Initialize sets up the SCIM module and registers all /scim/v2 routes.
func Initialize(
	mux *http.ServeMux,
	userService user.UserServiceInterface,
	userTypeService entitytype.EntityTypeServiceInterface,
	groupService group.GroupServiceInterface,
	cfg scimconfig.SCIMConfig,
) {
	discovery.Initialize(mux, userTypeService, cfg, scimServerStartTime)
	users.Initialize(mux, userService, userTypeService, cfg)
	groups.Initialize(mux, groupService, cfg)
	registerUnsupportedRoutes(mux)
}

// registerUnsupportedRoutes registers the endpoints that are not implemented and answer 501.
func registerUnsupportedRoutes(mux *http.ServeMux) {
	opts := scim.CRUDCORSOptions
	// Unimplemented endpoints
	for _, pattern := range []string{
		"POST " + scim.SCIMBasePath + "/Bulk",
		"POST " + scim.SCIMBasePath + "/.search",
		"PATCH " + scim.SCIMBasePath + "/Users/{id}",
	} {
		mux.HandleFunc(middleware.WithCORS(pattern, func(w http.ResponseWriter, r *http.Request) {
			scim.HandleUnsupportedRequest(w, r,
				*log.GetLogger().With(log.String(log.LoggerKeyComponentName, "SCIMUnsupported")))
		}, opts))
	}
}
