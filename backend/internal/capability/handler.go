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

package capability

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/error/apierror"
	"github.com/thunder-id/thunderid/internal/system/log"
	sysutils "github.com/thunder-id/thunderid/internal/system/utils"
)

// capabilityHandler serves the caller's capabilities.
type capabilityHandler struct {
	service *capabilityService
	logger  *log.Logger
}

// newCapabilityHandler returns a capabilityHandler.
func newCapabilityHandler(service *capabilityService) *capabilityHandler {
	return &capabilityHandler{
		service: service,
		logger:  log.GetLogger().With(log.String(log.LoggerKeyComponentName, "CapabilityHandler")),
	}
}

// HandleCapabilitiesGetRequest returns the management actions the caller may perform.
func (h *capabilityHandler) HandleCapabilitiesGetRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	capabilities, svcErr := h.service.GetCapabilities(ctx)
	if svcErr != nil {
		h.logger.Error(ctx, "Error evaluating capabilities", log.Any("serviceError", svcErr))
		sysutils.WriteErrorResponse(ctx, w, http.StatusInternalServerError, apierror.ErrorResponse{
			Code:        svcErr.Code,
			Message:     svcErr.Error,
			Description: svcErr.ErrorDescription,
		})
		return
	}

	sysutils.WriteSuccessResponse(ctx, w, http.StatusOK, capabilities)
}
