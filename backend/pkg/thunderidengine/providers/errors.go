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

package providers

import (
	"github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Organization unit provider errors. The runtime branches on these codes, so an
// OrganizationUnitProvider implementation must return them for the corresponding conditions;
// any other code is surfaced to the user as a generic failure.
var (
	// ErrorOrganizationUnitNameConflict is the error an OrganizationUnitProvider returns when the
	// requested name is already taken by a sibling organization unit.
	ErrorOrganizationUnitNameConflict = common.ServiceError{
		Type: common.ClientErrorType,
		Code: "OU-1004",
		Error: common.I18nMessage{
			Key:          "error.ouservice.organization_unit_name_conflict",
			DefaultValue: "Organization unit name conflict",
		},
		ErrorDescription: common.I18nMessage{
			Key:          "error.ouservice.organization_unit_name_conflict_description",
			DefaultValue: "An organization unit with the same name exists under the same parent",
		},
	}

	// ErrorOrganizationUnitHandleConflict is the error an OrganizationUnitProvider returns when the
	// requested handle is already taken by a sibling organization unit.
	ErrorOrganizationUnitHandleConflict = common.ServiceError{
		Type: common.ClientErrorType,
		Code: "OU-1008",
		Error: common.I18nMessage{
			Key:          "error.ouservice.organization_unit_handle_conflict",
			DefaultValue: "Organization unit handle conflict",
		},
		ErrorDescription: common.I18nMessage{
			Key:          "error.ouservice.organization_unit_handle_conflict_description",
			DefaultValue: "An organization unit with the same handle already exists under the same parent",
		},
	}
)

// Consent provider errors. The runtime branches on these codes, so a ConsentProvider
// implementation must return them for the corresponding conditions; any other client error
// is surfaced to the user as a generic failure.
var (
	// ErrorEssentialConsentDenied is the error a ConsentProvider returns from RecordConsent when
	// the user denied one or more essential consent attributes.
	ErrorEssentialConsentDenied = common.ServiceError{
		Type: common.ClientErrorType,
		Code: "AUTH-CES-1006",
		Error: common.I18nMessage{
			Key:          "error.consentenforcerservice.essential_consent_denied",
			DefaultValue: "Essential consent denied",
		},
		ErrorDescription: common.I18nMessage{
			Key:          "error.consentenforcerservice.essential_consent_denied_description",
			DefaultValue: "One or more essential consent attributes were denied",
		},
	}
)
