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

package federatedsync

import tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"

// Client errors for the federated sync service.
var (
	// ErrorFederatedSyncFailed is the error returned when the account's groups or roles refuse the sync, or
	// an Override all mapping can't be fully resolved.
	ErrorFederatedSyncFailed = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "AUTHN-SYNC-1001",
		Error: tidcommon.I18nMessage{
			Key:          "error.federatedsyncservice.federated_sync_failed",
			DefaultValue: "Federated sync failed",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.federatedsyncservice.federated_sync_failed_description",
			DefaultValue: "The account could not be updated with the identity provider's data",
		},
	}
)
