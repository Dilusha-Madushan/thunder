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

package attributeverification

import tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

// ErrorAttributeNotVerifiable is returned when an attribute cannot be pinned or recorded as verified.
var ErrorAttributeNotVerifiable = tidcommon.ServiceError{
	Type: tidcommon.ClientErrorType,
	Code: "AVS-1001",
	Error: tidcommon.I18nMessage{
		Key:          "error.attributeverificationservice.attribute_not_verifiable",
		DefaultValue: "Attribute cannot be verified",
	},
	ErrorDescription: tidcommon.I18nMessage{
		Key:          "error.attributeverificationservice.attribute_not_verifiable_description",
		DefaultValue: "The attribute is not a current email or mobile contact of a user that can be verified",
	},
}
