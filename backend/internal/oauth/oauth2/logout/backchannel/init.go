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

package backchannel

import (
	"time"

	oauthconfig "github.com/thunder-id/thunderid/internal/oauth/config"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/tokenservice"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	syshttp "github.com/thunder-id/thunderid/internal/system/http"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize builds the dispatcher. The composition root registers it on the session termination hook, starts it once
// the server is about to serve, and stops it during graceful shutdown. Logout tokens are delivered through a client
// from outbound that follows no redirects, and each participant's outcome is audited on bus. While back-channel logout
// is disabled, it returns a stand-in that only audits each participant as not supported.
func Initialize(
	tokens tokenservice.TokenBuilderInterface,
	clients providers.ActorProvider,
	events providers.ObservabilityProvider,
	bus eventbus.EventBusInterface,
	cfg oauthconfig.Config,
	outbound syshttp.OutboundClientFactoryInterface,
) DispatcherInterface {
	bcl := cfg.OAuth.Logout.Backchannel
	if !bcl.IsEnabled() {
		return &disabledDispatcher{bus: bus}
	}
	httpClient := outbound.NewHTTPClientWithoutRedirects(time.Duration(bcl.RequestTimeout) * time.Second)
	return newDispatcher(bcl, tokens, clients, httpClient, events, bus)
}
