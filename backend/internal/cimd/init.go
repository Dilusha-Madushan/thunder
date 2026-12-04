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

package cimd

import (
	"net/http"

	syshttp "github.com/thunder-id/thunderid/internal/system/http"

	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// Initialize initializes the Client ID Metadata Document service and registers its routes. A document's
// URL is the client identifier itself, which anyone presenting a client_id can name, so documents are
// retrieved through strictClients, whose clients always refuse private and loopback addresses on the
// connected address.
func Initialize(mux *http.ServeMux, strictClients syshttp.OutboundClientFactoryInterface) CIMDServiceInterface {
	cimdService := newCIMDService(strictClients)
	registerRoutes(mux, newCIMDHandler(cimdService))
	return cimdService
}

// registerRoutes registers the routes for Client ID Metadata Document operations.
func registerRoutes(mux *http.ServeMux, cimdHandler *cimdHandler) {
	opts := middleware.CORSOptions{
		AllowedMethods:   []string{"POST"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	mux.HandleFunc(middleware.WithCORS("POST /cimd/preview", cimdHandler.HandlePreviewRequest, opts))
	mux.HandleFunc(middleware.WithCORS("OPTIONS /cimd/preview",
		func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(http.StatusNoContent)
		}, opts))
}
