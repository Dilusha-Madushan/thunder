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

// Package dcr provides Dynamic Client Registration (DCR) implementation.
package dcr

import (
	"context"
	"fmt"
	"net/http"

	"github.com/thunder-id/thunderid/internal/application"
	oauthconfig "github.com/thunder-id/thunderid/internal/oauth/config"
	"github.com/thunder-id/thunderid/internal/system/database/provider"
	i18nmgt "github.com/thunder-id/thunderid/internal/system/i18n/mgt"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/middleware"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize initializes the DCR service and registers its routes.
func Initialize(
	mux *http.ServeMux,
	appService application.ApplicationServiceInterface,
	i18nService i18nmgt.I18nServiceInterface,
	authnProvider providers.AuthnProviderManager,
	cfg oauthconfig.Config,
) error {
	// Fetch runtime transient transactioner for OAuth services.
	transactioner, err := provider.GetDBProvider().GetRuntimeTransientDBTransactioner()
	if err != nil {
		wrappedErr := fmt.Errorf("failed to get runtime transient DB transactioner for DCR: %w", err)
		// Service initialization runs during application startup, outside any request.
		log.GetLogger().Error(context.Background(),
			"Failed to initialize DCR service", log.Error(wrappedErr))
		return wrappedErr
	}
	dcrService := newDCRService(appService, i18nService, authnProvider, transactioner)
	dcrHandler := newDCRHandler(dcrService, cfg)
	registerRoutes(mux, dcrHandler)
	return nil
}

// registerRoutes registers the routes for DCR operations.
func registerRoutes(mux *http.ServeMux, dcrHandler *dcrHandler) {
	opts := middleware.CORSOptions{
		AllowedMethods:   []string{"POST", "GET", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	noContent := func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}

	mux.HandleFunc(middleware.WithCORS("POST /oauth2/dcr/register",
		dcrHandler.HandleDCRRegistration, opts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS /oauth2/dcr/register", noContent, opts))

	// RFC 7592 client configuration endpoint.
	mux.HandleFunc(middleware.WithCORS("GET /oauth2/dcr/register/{client_id}",
		dcrHandler.HandleGetClientConfiguration, opts))
	mux.HandleFunc(middleware.WithCORS("PUT /oauth2/dcr/register/{client_id}",
		dcrHandler.HandleUpdateClientConfiguration, opts))
	mux.HandleFunc(middleware.WithCORS("DELETE /oauth2/dcr/register/{client_id}",
		dcrHandler.HandleDeleteClientConfiguration, opts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS /oauth2/dcr/register/{client_id}", noContent, opts))
}
