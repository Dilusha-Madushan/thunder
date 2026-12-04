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

package client

import (
	"errors"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// errSMTPReadLimitExceeded is returned when an SMTP server sends more than a session may read.
var errSMTPReadLimitExceeded = errors.New("smtp server sent more data than the session allows")

// ErrorInvalidProvider is the error returned when an invalid provider is specified.
var ErrorInvalidProvider = tidcommon.ServiceError{
	Type: tidcommon.ClientErrorType,
	Code: "MNC-1001",
	Error: tidcommon.I18nMessage{
		Key:          "error.notificationclient.unsupported_notification_provider",
		DefaultValue: "Unsupported notification provider",
	},
	ErrorDescription: tidcommon.I18nMessage{
		Key:          "error.notificationclient.unsupported_notification_provider.description",
		DefaultValue: "The requested notification provider is not supported.",
	},
}
