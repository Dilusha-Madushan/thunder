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

package project

import (
	"net/http"

	"github.com/modelcontextprotocol/go-sdk/mcp"

	"github.com/thunder-id/thunderid/internal/ou"
	declarativeresource "github.com/thunder-id/thunderid/internal/system/declarative_resource"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/internal/system/managedresource"
	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// Initialize builds the project service over the database store and registers the project
// management routes and MCP tools. The returned exporter exports projects as declarative resources. bus is
// required: the service publishes the audit event of every project it creates, updates or deletes on it.
func Initialize(
	mux *http.ServeMux, mcpServer *mcp.Server, ouService ou.OrganizationUnitServiceInterface,
	entities projectEntityReader, bus eventbus.EventBusInterface, projectsRequired bool,
) (ProjectServiceInterface, declarativeresource.ResourceExporter, error) {
	if bus == nil {
		return nil, nil, errNilEventBus
	}
	store, transactioner, err := newProjectStore()
	if err != nil {
		return nil, nil, err
	}

	service := newProjectService(store, transactioner, ouService, entities, bus, projectsRequired)
	service.managed = managedresource.GetStore()
	registerRoutes(mux, newProjectHandler(service))
	if mcpServer != nil {
		registerMCPTools(mcpServer, service)
	}
	return service, newProjectExporter(service), nil
}

// registerRoutes registers the project management routes.
func registerRoutes(mux *http.ServeMux, h *projectHandler) {
	collectionOpts := middleware.CORSOptions{
		AllowedMethods:   []string{"GET", "POST"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	resourceOpts := middleware.CORSOptions{
		AllowedMethods:   []string{"GET", "PUT", "DELETE"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	checkOpts := middleware.CORSOptions{
		AllowedMethods:   []string{"GET"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}

	mux.HandleFunc(middleware.WithCORS("POST "+projectsPath,
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectPostRequest)).ServeHTTP, collectionOpts))
	mux.HandleFunc(middleware.WithCORS("GET "+projectsPath,
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectListRequest)).ServeHTTP, collectionOpts))
	mux.HandleFunc(middleware.WithCORS("GET "+projectsPath+"/{id}",
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectGetRequest)).ServeHTTP, resourceOpts))
	mux.HandleFunc(middleware.WithCORS("PUT "+projectsPath+"/{id}",
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectPutRequest)).ServeHTTP, resourceOpts))
	mux.HandleFunc(middleware.WithCORS("DELETE "+projectsPath+"/{id}",
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectDeleteRequest)).ServeHTTP, resourceOpts))

	mux.HandleFunc(middleware.WithCORS("GET "+projectsPath+"/{id}/deletion-check",
		middleware.CorrelationIDMiddleware(http.HandlerFunc(h.HandleProjectDeletionCheckRequest)).ServeHTTP,
		checkOpts))

	mux.HandleFunc(middleware.WithCORS("OPTIONS "+projectsPath,
		func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(http.StatusNoContent) }, collectionOpts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+projectsPath+"/{id}",
		func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(http.StatusNoContent) }, resourceOpts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+projectsPath+"/{id}/deletion-check",
		func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(http.StatusNoContent) }, checkOpts))
}
