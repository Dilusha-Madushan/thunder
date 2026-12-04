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

package ciba

import (
	"context"
	"net/http"

	"github.com/thunder-id/thunderid/internal/flow/flowexec"
	oauthconfig "github.com/thunder-id/thunderid/internal/oauth/config"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/clientauth"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/constants"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/discovery"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/jti"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/internal/system/jose/jwt"
	"github.com/thunder-id/thunderid/internal/system/middleware"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize initializes the CIBA backchannel authentication handler, registers its routes,
// and returns the CIBAServiceInterface. The store is created internally and never exposed.
// The returned service is used by both the callback dispatcher and the token grant handler. Every
// refused client authentication is audited on bus.
func Initialize(
	mux *http.ServeMux,
	jwtService jwt.JWTServiceInterface,
	actorProvider providers.ActorProvider,
	authnProvider providers.AuthnProviderManager,
	flowExecService flowexec.FlowExecServiceInterface,
	discoveryService discovery.DiscoveryServiceInterface,
	resourceService providers.ResourceServerProvider,
	runtimeStore providers.RuntimeStoreProvider,
	jtiStore jti.JTIStoreInterface,
	governance providers.IdentityGovernanceProvider,
	authzDetails providers.AuthorizationDetailProvider,
	cfg oauthconfig.Config,
	bus eventbus.EventBusInterface,
) CIBAServiceInterface {
	store := newCIBAStore(runtimeStore)
	cibaSvc := newCIBAService(store, flowExecService, jwtService, actorProvider, resourceService, governance,
		authzDetails, cfg)
	cibaHandler := newCIBAHandler(cibaSvc)
	registerRoutes(mux, cibaHandler, actorProvider, authnProvider, jwtService, discoveryService,
		jtiStore, governance, cfg.OAuth.ClientAssertion, cfg.JWT.Leeway, bus)
	return cibaSvc
}

// registerRoutes registers the bc-authorize endpoint only. The callback (/oauth2/auth/callback)
// is handled by the shared callback package which dispatches by grant type.
func registerRoutes(
	mux *http.ServeMux,
	cibaHandler CIBAHandlerInterface,
	actorProvider providers.ActorProvider,
	authnProvider providers.AuthnProviderManager,
	jwtService jwt.JWTServiceInterface,
	discoveryService discovery.DiscoveryServiceInterface,
	jtiStore jti.JTIStoreInterface,
	governance providers.IdentityGovernanceProvider,
	assertionCfg engineconfig.ClientAssertionConfig,
	jwtLeeway int64,
	bus eventbus.EventBusInterface,
) {
	corsOpts := middleware.CORSOptions{
		AllowedMethods:   []string{"POST"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}

	issuer := discoveryService.GetOAuth2AuthorizationServerMetadata(context.Background()).Issuer
	clientAuthMiddleware := clientauth.ClientAuthMiddleware(actorProvider, authnProvider, governance, jwtService,
		jtiStore, issuer, assertionCfg, jwtLeeway, bus)
	authHandler := clientAuthMiddleware(http.HandlerFunc(cibaHandler.HandleBackchannelAuthRequest))

	authPattern, wrappedAuthHandler := middleware.WithCORS(
		"POST "+constants.OAuth2BackchannelAuthEndpoint,
		authHandler.ServeHTTP,
		corsOpts,
	)
	mux.HandleFunc(authPattern, wrappedAuthHandler)
}
