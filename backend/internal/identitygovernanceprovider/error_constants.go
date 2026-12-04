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

package identitygovernanceprovider

import (
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// errGovernanceUnavailable is returned for a lifecycle operation when identity governance is disabled.
var errGovernanceUnavailable = tidcommon.ServiceError{
	Type: tidcommon.ClientErrorType,
	Code: "IGP-1001",
	Error: tidcommon.I18nMessage{
		Key:          "error.identitygovernanceprovider.unavailable",
		DefaultValue: "Identity governance is not available",
	},
	ErrorDescription: tidcommon.I18nMessage{
		Key:          "error.identitygovernanceprovider.unavailable_description",
		DefaultValue: "No identity governance authority is configured for this deployment",
	},
}
