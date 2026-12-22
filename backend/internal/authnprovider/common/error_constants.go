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

package common

// Error codes.
const (
	ErrorCodeSystemError          = "AUP-0001"
	ErrorCodeAuthenticationFailed = "AUP-0002"
	ErrorCodeUserNotFound         = "AUP-0003"
	ErrorCodeInvalidToken         = "AUP-0004"
	ErrorCodeNotImplemented       = "AUP-0005"
	ErrorCodeInvalidRequest       = "AUP-0006"
	ErrorCodeAmbiguousUser        = "AUP-0007"
	ErrorCodeEnrollmentFailed     = "AUP-0008"
	// ErrorCodeAccountLocked is returned when an automatic lock refuses the identity.
	ErrorCodeAccountLocked = "AUP-0009"
	// ErrorCodeAccountSuspended is returned when a suspension refuses the identity.
	ErrorCodeAccountSuspended = "AUP-0010"
	// ErrorCodeTokenRequestRejected is returned when a federated identity provider rejects the token request.
	ErrorCodeTokenRequestRejected = "AUP-0011"
	// ErrorCodeNotEnrolled is returned when the entity has no credential of the requested type.
	ErrorCodeNotEnrolled = "AUP-0012"
	// ErrorCodeAlreadyEnrolled is returned when an enrollment is refused because the entity already has a
	// credential of the type.
	ErrorCodeAlreadyEnrolled = "AUP-0013"
	// ErrorCodeEnrollmentSessionEnded is returned when an enrollment session is missing, expired or used up.
	ErrorCodeEnrollmentSessionEnded = "AUP-0014"
	// ErrorCodeCredentialsReadOnly is returned when the entity's credentials cannot change, as for an entity
	// declared in a resource file.
	ErrorCodeCredentialsReadOnly = "AUP-0015"
)
