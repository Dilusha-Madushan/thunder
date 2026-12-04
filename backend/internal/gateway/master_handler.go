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

package gateway

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/middleware"
	sysutils "github.com/thunder-id/thunderid/internal/system/utils"
)

// handleGetMaster reports what a gateway holds, resource by resource.
func (h *versionHandler) handleGetMaster(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	master, svcErr := h.service.GetMaster(ctx, r.PathValue("id"))
	if svcErr != nil {
		handleError(ctx, w, svcErr)
		return
	}
	sysutils.WriteSuccessResponse(ctx, w, http.StatusOK, master)
}

// handleListMasters lists a gateway's masters, newest first.
func (h *versionHandler) handleListMasters(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	masters, svcErr := h.service.ListMasters(ctx, r.PathValue("id"))
	if svcErr != nil {
		handleError(ctx, w, svcErr)
		return
	}
	sysutils.WriteSuccessResponse(ctx, w, http.StatusOK, masters)
}

// handleGetResourceHistory reports one resource's entry across a gateway's masters. The resource is
// named by its key, type and id, as the diff and the master name it.
func (h *versionHandler) handleGetResourceHistory(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	key := r.PathValue("type") + "/" + r.PathValue("resource")
	history, svcErr := h.service.GetResourceHistory(ctx, r.PathValue("id"), key)
	if svcErr != nil {
		handleError(ctx, w, svcErr)
		return
	}
	sysutils.WriteSuccessResponse(ctx, w, http.StatusOK, history)
}

// registerMasterRoutes serves what each gateway holds.
func registerMasterRoutes(mux *http.ServeMux, h *versionHandler) {
	noContent := func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}
	readOpts := middleware.CORSOptions{
		AllowedMethods:   []string{"GET"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	for path, handler := range map[string]http.HandlerFunc{
		"/gateways/{id}/master":                             h.handleGetMaster,
		"/gateways/{id}/master/history":                     h.handleListMasters,
		"/gateways/{id}/master/resources/{type}/{resource}": h.handleGetResourceHistory,
	} {
		mux.HandleFunc(middleware.WithCORS("GET "+path, handler, readOpts))
		mux.HandleFunc(middleware.WithCORS("OPTIONS "+path, noContent, readOpts))
	}
}
