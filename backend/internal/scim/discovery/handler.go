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

	scim "github.com/thunder-id/thunderid/internal/scim/common"
	"github.com/thunder-id/thunderid/internal/system/log"
)

// scimDiscoveryHandler handles SCIM discovery HTTP requests.
type scimDiscoveryHandler struct {
	svc     SCIMDiscoveryServiceInterface
	baseURL string
	logger  log.Logger
}

// newSCIMDiscoveryHandler creates the discovery handler around the given service.
func newSCIMDiscoveryHandler(svc SCIMDiscoveryServiceInterface, baseURL string) *scimDiscoveryHandler {
	return &scimDiscoveryHandler{
		svc:     svc,
		baseURL: baseURL,
		logger: *log.GetLogger().With(
			log.String(log.LoggerKeyComponentName, "SCIMDiscoveryHandler")),
	}
}

// HandleServiceProviderConfigGetRequest handles GET /scim/v2/ServiceProviderConfig.
func (sh *scimDiscoveryHandler) HandleServiceProviderConfigGetRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()

	config := sh.svc.GetServiceProviderConfig(ctx, sh.baseURL)
	scim.WriteSCIMSuccessResponse(ctx, w, http.StatusOK, config, sh.logger)

	sh.logger.Debug(ctx, "SCIM ServiceProviderConfig GET response sent")
}

// HandleSchemaListRequest handles GET /scim/v2/Schemas.
func (sh *scimDiscoveryHandler) HandleSchemaListRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()

	startIndex, count := scim.ParseSCIMPaginationQueryParams(r)
	listResp, svcErr := sh.svc.ListSchemas(ctx, sh.baseURL, startIndex, count)
	if svcErr != nil {
		scim.HandleSCIMError(w, r, svcErr, sh.logger)
		return
	}

	scim.WriteSCIMSuccessResponse(ctx, w, http.StatusOK, listResp, sh.logger)
	sh.logger.Debug(ctx, "SCIM Schemas list response sent",
		log.Int("totalResults", listResp.TotalResults))
}

// HandleSchemaGetRequest handles GET /scim/v2/Schemas/{id}.
func (sh *scimDiscoveryHandler) HandleSchemaGetRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	schemaURN := r.PathValue("id")
	if schemaURN == "" {
		scim.HandleSCIMError(w, r, &scim.ErrorSchemaNotFound, sh.logger)
		return
	}

	schema, svcErr := sh.svc.GetSchema(ctx, schemaURN, sh.baseURL)
	if svcErr != nil {
		scim.HandleSCIMError(w, r, svcErr, sh.logger)
		return
	}

	scim.WriteSCIMSuccessResponse(ctx, w, http.StatusOK, schema, sh.logger)
	sh.logger.Debug(ctx, "SCIM Schema GET response sent", log.String("urn", schemaURN))
}

// HandleResourceTypeListRequest handles GET /scim/v2/ResourceTypes.
func (sh *scimDiscoveryHandler) HandleResourceTypeListRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	listResp, svcErr := sh.svc.ListResourceTypes(ctx, sh.baseURL)
	if svcErr != nil {
		scim.HandleSCIMError(w, r, svcErr, sh.logger)
		return
	}

	scim.WriteSCIMSuccessResponse(ctx, w, http.StatusOK, listResp, sh.logger)
	sh.logger.Debug(ctx, "SCIM ResourceTypes list response sent",
		log.Int("totalResults", listResp.TotalResults))
}

// HandleResourceTypeGetRequest handles GET /scim/v2/ResourceTypes/{id}.
func (sh *scimDiscoveryHandler) HandleResourceTypeGetRequest(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()

	resourceTypeID := r.PathValue("id")
	if resourceTypeID == "" {
		scim.HandleSCIMError(w, r, &scim.ErrorResourceTypeNotFound, sh.logger)
		return
	}

	rt, svcErr := sh.svc.GetResourceType(ctx, resourceTypeID, sh.baseURL)
	if svcErr != nil {
		scim.HandleSCIMError(w, r, svcErr, sh.logger)
		return
	}

	scim.WriteSCIMSuccessResponse(ctx, w, http.StatusOK, rt, sh.logger)
	sh.logger.Debug(ctx, "SCIM ResourceType GET response sent", log.String("id", resourceTypeID))
}
