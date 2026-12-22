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

package projectscope

import (
	"unicode/utf8"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Error codes the project service returns when it checks a resource placed in a project.
// Services on either plane match them here, without linking the Control Plane only project package.
const (
	// ProjectNotFoundErrorCode is returned when no project exists with the given ID.
	ProjectNotFoundErrorCode = "PRJ-1002"
	// OUNotInProjectErrorCode is returned when the organization unit of a resource in a project does not exist.
	OUNotInProjectErrorCode = "PRJ-1010"
	// TypeNotManagedErrorCode is returned when the project does not manage the resource's type.
	TypeNotManagedErrorCode = "PRJ-1017"
)

// ErrorTypeNotManaged is the error returned when a resource is placed in a project that does not manage its
// type. The project service returns it, and an import dry run reports it for a project the same import creates.
var ErrorTypeNotManaged = tidcommon.ServiceError{
	Type: tidcommon.ClientErrorType,
	Code: TypeNotManagedErrorCode,
	Error: tidcommon.I18nMessage{
		Key:          "error.projectservice.type_not_managed",
		DefaultValue: "The project does not manage this resource type",
	},
	ErrorDescription: tidcommon.I18nMessage{
		Key:          "error.projectservice.type_not_managed_description",
		DefaultValue: "Add the resource type to the project's managed types first",
	},
}

// MaxProjectIDLength is the length of a PROJECT_ID column. A longer project ID names no project.
const MaxProjectIDLength = 36

// ProjectIDTooLong reports whether a project ID is longer than a PROJECT_ID column holds, counted in
// characters.
func ProjectIDTooLong(projectID string) bool {
	return utf8.RuneCountInString(projectID) > MaxProjectIDLength
}
