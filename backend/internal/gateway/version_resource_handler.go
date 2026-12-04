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

	sysutils "github.com/thunder-id/thunderid/internal/system/utils"
)

type appliedConfigurationHandler struct {
	service AppliedConfigurationServiceInterface
}

func newAppliedConfigurationHandler(service AppliedConfigurationServiceInterface) *appliedConfigurationHandler {
	return &appliedConfigurationHandler{service: service}
}

// handleGetAppliedConfiguration returns the configuration a gateway runs, every resource as its own
// read returns it.
func (h *appliedConfigurationHandler) handleGetAppliedConfiguration(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	configuration, svcErr := h.service.GetAppliedConfiguration(ctx, r.PathValue("id"))
	if svcErr != nil {
		handleError(ctx, w, svcErr)
		return
	}
	sysutils.WriteSuccessResponse(ctx, w, http.StatusOK, configuration)
}
