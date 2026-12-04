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

package identitygovernance

import (
	"errors"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Client errors for identity governance operations. A refusal at an access check is returned as a
// Decision, not as one of these.
var (
	// ErrorMissingSubject is returned when an operation names no identity.
	ErrorMissingSubject = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "IGS-1001",
		Error: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.missing_subject",
			DefaultValue: "Invalid request",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.missing_subject_description",
			DefaultValue: "An identity is required",
		},
	}
	// ErrorNotApplicable is returned when the operation does not apply to the identity's current
	// state, such as unsuspending an identity that is not suspended.
	ErrorNotApplicable = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "IGS-1002",
		Error: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.not_applicable",
			DefaultValue: "Operation does not apply",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.not_applicable_description",
			DefaultValue: "The operation does not apply to the identity's current state",
		},
	}
	// ErrorEntityNotFound is returned when no identity has the given ID.
	ErrorEntityNotFound = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "IGS-1003",
		Error: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.entity_not_found",
			DefaultValue: "Identity not found",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.entity_not_found_description",
			DefaultValue: "No identity exists with the given ID",
		},
	}
	// ErrorOperatorNoteTooLong is returned when a suspension's operator note exceeds the limit.
	ErrorOperatorNoteTooLong = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "IGS-1004",
		Error: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.operator_note_too_long",
			DefaultValue: "Invalid request",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.identitygovernanceservice.operator_note_too_long_description",
			DefaultValue: "The operator note must be at most 100 characters",
		},
	}
)

// errNoEntityStateProvider is returned when the service is built without an entity state provider.
var errNoEntityStateProvider = errors.New("identity governance requires an entity state provider")

// errNoServerConfigService is returned when the service is built without a server-config service.
var errNoServerConfigService = errors.New("identity governance requires a server-config service")

// errNoDBProvider is returned when the service is built without a database provider.
var errNoDBProvider = errors.New("identity governance requires a database provider")

// errNilEventBus is returned when the service is initialized without the event bus it audits on.
var errNilEventBus = errors.New("identity governance requires an event bus")
