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

package sysauthz

import (
	"errors"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Authorization errors for system-level authorization checks.
var (
	// ErrorGrantNotPermitted is returned when an operation would confer permissions that the caller
	// does not itself hold. Distinct from tidcommon.ErrorUnauthorized so that clients can tell the
	// two refusals apart; both map to 403.
	ErrorGrantNotPermitted = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "SAZ-4030",
		Error: tidcommon.I18nMessage{
			Key:          "error.sysauthz.grant_not_permitted",
			DefaultValue: "Insufficient privileges to grant these permissions",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.sysauthz.grant_not_permitted_description",
			DefaultValue: "The operation would grant permissions that the caller does not hold",
		},
	}
)

// errMultipleListOUs is returned by AccessibleResources.listOU when a list would span several
// organization units.
var errMultipleListOUs = errors.New("the list spans more than one organization unit")
