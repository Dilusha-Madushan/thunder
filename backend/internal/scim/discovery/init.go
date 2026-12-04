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

package discovery

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/entitytype"
	scim "github.com/thunder-id/thunderid/internal/scim/common"
	scimconfig "github.com/thunder-id/thunderid/internal/scim/config"
	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// Initialize sets up the SCIM discovery module and registers its routes.
func Initialize(
	mux *http.ServeMux,
	userTypeService entitytype.EntityTypeServiceInterface,
	cfg scimconfig.SCIMConfig,
	serverStartTime string,
) {
	svc := newSCIMDiscoveryService(userTypeService, cfg, serverStartTime)
	registerRoutes(mux, newSCIMDiscoveryHandler(svc, cfg.PublicURL))
}

// registerRoutes registers the discovery routes under /scim/v2.
func registerRoutes(mux *http.ServeMux, h *scimDiscoveryHandler) {
	opts := scim.ReadOnlyCORSOptions
	routes := []struct {
		path    string
		handler http.HandlerFunc
	}{
		{"/ServiceProviderConfig", h.HandleServiceProviderConfigGetRequest},
		{"/Schemas", h.HandleSchemaListRequest},
		{"/Schemas/{id}", h.HandleSchemaGetRequest},
		{"/ResourceTypes", h.HandleResourceTypeListRequest},
		{"/ResourceTypes/{id}", h.HandleResourceTypeGetRequest},
	}
	for _, route := range routes {
		mux.HandleFunc(middleware.WithCORS("GET "+scim.SCIMBasePath+route.path, route.handler, opts))
		mux.HandleFunc(middleware.WithCORS("OPTIONS "+scim.SCIMBasePath+route.path, scim.HandlePreflightRequest, opts))
	}
}
