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
	"errors"

	"github.com/thunder-id/thunderid/internal/system/error/apierror"
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// errorAuthorizationDetailsTypeNotFound is returned when no type is registered under the requested value.
var errorAuthorizationDetailsTypeNotFound = apierror.ErrorResponse{
	Code: "RAR-1029",
	Message: tidcommon.I18nMessage{
		Key:          "error.discoveryservice.authorization_details_type_not_found",
		DefaultValue: "Authorization details type not found",
	},
	Description: tidcommon.I18nMessage{
		Key:          "error.discoveryservice.authorization_details_type_not_found_description",
		DefaultValue: "No authorization details type is registered under the requested value",
	},
}

// internalServerError is returned when the type metadata cannot be served.
var internalServerError = apierror.ErrorResponse{
	Code:        tidcommon.InternalServerError.Code,
	Message:     tidcommon.InternalServerError.Error,
	Description: tidcommon.InternalServerError.ErrorDescription,
}

// errAuthorizationDetailsTypesUnavailable is returned when the registered types cannot be read.
var errAuthorizationDetailsTypesUnavailable = errors.New("authorization details types cannot be read")
