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

package flowexec

import (
	"net/http"

	"github.com/modelcontextprotocol/go-sdk/mcp"

	flowconfig "github.com/thunder-id/thunderid/internal/flow/config"
	"github.com/thunder-id/thunderid/internal/flow/executor"
	"github.com/thunder-id/thunderid/internal/flow/graphbuilder"
	"github.com/thunder-id/thunderid/internal/flow/interceptor"
	"github.com/thunder-id/thunderid/internal/flow/session"
	"github.com/thunder-id/thunderid/internal/system/jose/jwt"
	"github.com/thunder-id/thunderid/internal/system/middleware"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize creates and configures the flow execution service components.
//
// mcpServer is optional. Given one, the onboard_agents and onboard_users MCP tools are registered with it.
func Initialize(
	mux *http.ServeMux,
	mcpServer *mcp.Server,
	flowProvider providers.FlowProvider,
	actorProvider providers.ActorProvider,
	ouProvider providers.OrganizationUnitProvider,
	executorRegistry executor.ExecutorRegistryInterface,
	interceptorRegistry interceptor.InterceptorRegistryInterface,
	observabilitySvc providers.ObservabilityProvider,
	cryptoSvc providers.RuntimeCryptoProvider,
	attestationVerifier providers.AttestationProvider,
	graphBuilder graphbuilder.GraphBuilderInterface,
	jwtService jwt.JWTServiceInterface,
	storeProvider providers.RuntimeStoreProvider,
	transactioner providers.Transactioner,
	serverConfigSvc flowconfig.ServerConfigReader,
	ssoTransport session.HandleTransportInterface,
	sessions sessionLifetime,
	governance providers.IdentityGovernanceProvider,
	variableValuesProvider variableValueProvider,
	flowVisibility flowVisibilityProvider,
	permissionProvider providers.PermissionProvider,
	cfg flowconfig.Config,
) (FlowExecServiceInterface, error) {
	flowStore := newFlowStore(storeProvider)
	interceptorRunner := newInterceptorRunner(interceptorRegistry)
	flowEngine := newFlowEngine(executorRegistry, interceptorRunner, observabilitySvc,
		flowProvider, graphBuilder, variableValuesProvider)
	flowExecService := newFlowExecService(flowProvider, flowStore, flowEngine,
		actorProvider, ouProvider, observabilitySvc, transactioner, cryptoSvc, attestationVerifier,
		graphBuilder, jwtService, serverConfigSvc, governance, flowVisibility, permissionProvider, cfg,
		sessions)

	handler := newFlowExecutionHandler(flowExecService, ssoTransport, sessions)
	registerRoutes(mux, handler)
	if mcpServer != nil {
		registerMCPTools(mcpServer, &flowTools{
			service: flowExecService, flows: flowProvider, serverConfig: serverConfigSvc})
	}

	return flowExecService, nil
}

func registerRoutes(mux *http.ServeMux, handler *flowExecutionHandler) {
	opts := middleware.CORSOptions{
		AllowedMethods:   []string{"POST"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	mux.HandleFunc(middleware.WithCORS("POST /flow/execute",
		middleware.CorrelationIDMiddleware(http.HandlerFunc(handler.HandleFlowExecutionRequest)).ServeHTTP, opts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS /flow/execute",
		func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusNoContent)
		}, opts))
}
