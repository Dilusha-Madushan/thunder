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

package serverconfig

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestDefaultResourceServerConfigNameSupported(t *testing.T) {
	assert.Equal(t, ConfigName("defaultResourceServer"), ConfigNameDefaultResourceServer)
	assert.True(t, ConfigNameDefaultResourceServer.IsValid())
	assert.Contains(t, supportedConfigNames, ConfigNameDefaultResourceServer)
}

func TestAccountAccessConfigNameSupported(t *testing.T) {
	assert.Equal(t, ConfigName("accountAccess"), ConfigNameAccountAccess)
	assert.True(t, ConfigNameAccountAccess.IsValid())
	assert.Contains(t, supportedConfigNames, ConfigNameAccountAccess)
}

func TestNotificationConfigNameSupported(t *testing.T) {
	assert.Equal(t, ConfigName("notification"), ConfigNameNotification)
	assert.True(t, ConfigNameNotification.IsValid())
	assert.Contains(t, supportedConfigNames, ConfigNameNotification)
}

func TestOnlyGatewayStaysOnTheServer(t *testing.T) {
	for _, name := range supportedConfigNames {
		assert.Equal(t, name != ConfigNameGateway, name.IsPortable(), string(name))
	}
}
