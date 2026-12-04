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

package usermgtprovider

import (
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Client errors for user management provider operations. Codes follow the UMP-* convention. Failures
// raised by the user service keep their own USR-* codes and are not remapped here.
var (
	// ErrorInvalidRequestFormat is returned when no user is supplied.
	ErrorInvalidRequestFormat = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "UMP-1001",
		Error: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.invalid_request_format",
			DefaultValue: "Invalid request format",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.invalid_request_format_description",
			DefaultValue: "The user to provision must be provided",
		},
	}

	// ErrorUserProvisioningDisabled is returned when the user provider is disabled by configuration.
	ErrorUserProvisioningDisabled = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "UMP-1002",
		Error: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.user_provisioning_disabled",
			DefaultValue: "User provisioning is disabled",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.user_provisioning_disabled_description",
			DefaultValue: "The deployment is not configured to provision users from the runtime",
		},
	}

	// ErrorUserManagementDisabled is returned when the disabled provider is asked to change an existing user.
	ErrorUserManagementDisabled = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "UMP-1003",
		Error: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.user_management_disabled",
			DefaultValue: "User management is disabled",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.usermgtprovider.user_management_disabled_description",
			DefaultValue: "The deployment is not configured to manage users from the runtime",
		},
	}
)
