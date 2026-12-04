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

package usermgtprovider

import (
	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/internal/user"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize initializes the user management provider.
func Initialize(userSvc user.UserServiceInterface) providers.UserMgtProvider {
	userMgtProviderConfig := config.GetServerRuntime().Config.UserMgtProvider
	switch userMgtProviderConfig.Type {
	case "disabled":
		return initializeDisabledUserMgtProvider()
	default:
		return initializeDefaultUserMgtProvider(userSvc)
	}
}

// initializeDefaultUserMgtProvider initializes the default user management provider.
func initializeDefaultUserMgtProvider(userSvc user.UserServiceInterface) providers.UserMgtProvider {
	return newDefaultUserMgtProvider(userSvc)
}

// initializeDisabledUserMgtProvider initializes the disabled user management provider.
func initializeDisabledUserMgtProvider() providers.UserMgtProvider {
	return NewDisabledUserMgtProvider()
}
