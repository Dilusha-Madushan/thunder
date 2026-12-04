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

package groups

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/group"
	scim "github.com/thunder-id/thunderid/internal/scim/common"
	scimconfig "github.com/thunder-id/thunderid/internal/scim/config"
	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// Initialize sets up the SCIM Groups module and registers its routes.
func Initialize(mux *http.ServeMux, groupService group.GroupServiceInterface, cfg scimconfig.SCIMConfig) {
	registerRoutes(mux, newSCIMGroupsHandler(newSCIMGroupsService(groupService), cfg))
}

// registerRoutes registers the Groups routes under /scim/v2.
func registerRoutes(mux *http.ServeMux, h *scimGroupsHandler) {
	opts := scim.CRUDCORSOptions
	base := scim.SCIMBasePath + "/Groups"
	route := func(pattern string, fn http.HandlerFunc) {
		mux.HandleFunc(middleware.WithCORS(pattern, fn, opts))
	}

	route("GET "+base, h.HandleGroupsListRequest)
	route("POST "+base, h.HandleGroupsCreateRequest)
	route("GET "+base+"/{id}", h.HandleGroupsGetRequest)
	route("PUT "+base+"/{id}", h.HandleGroupsReplaceRequest)
	route("PATCH "+base+"/{id}", h.HandleGroupsPatchRequest)
	route("DELETE "+base+"/{id}", h.HandleGroupsDeleteRequest)
	route("OPTIONS "+base, scim.HandlePreflightRequest)
	route("OPTIONS "+base+"/{id}", scim.HandlePreflightRequest)
}
