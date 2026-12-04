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

package revocation

import (
	"errors"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// ErrorEntryLimitExceeded is returned when one change would record more revocation entries than allowed.
var ErrorEntryLimitExceeded = tidcommon.ServiceError{
	Type: tidcommon.ClientErrorType,
	Code: "RVS-1001",
	Error: tidcommon.I18nMessage{
		Key:          "error.revocationservice.entry_limit_exceeded",
		DefaultValue: "Too many revocation entries",
	},
	ErrorDescription: tidcommon.I18nMessage{
		Key: "error.revocationservice.entry_limit_exceeded_description",
		DefaultValue: "The change would record {{param(entries)}} revocation entries, more than the " +
			"{{param(max)}} allowed for one change",
	},
}

// errMalformedAudience is returned when a token's audience claim is present but malformed.
var errMalformedAudience = errors.New("audience claim is malformed")
