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

package testutils

import (
	"testing"

	"github.com/stretchr/testify/require"
)

func TestSenderToConnectionBodyMapsLegacyHeaders(t *testing.T) {
	body, err := senderToConnectionBody(NotificationSender{
		Name: "SMS gateway", Provider: "custom",
		Properties: []SenderProperty{{Name: "http_headers", Value: "X-API-Key: secret, X-Tenant: tenant-1"}},
	})
	require.NoError(t, err)
	require.Equal(t, "X-API-Key: secret, X-Tenant: tenant-1", body["httpHeaders"])
	require.NotContains(t, body, "authentication")
}
