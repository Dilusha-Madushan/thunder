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

package agent

import (
	"github.com/thunder-id/thunderid/internal/system/config"
)

// getSelfServiceMaxAge returns the maximum age in seconds of the owner's sign-in for a self-service change that
// proves no current credential.
func getSelfServiceMaxAge() int64 {
	return int64(config.GetServerRuntime().Config.User.SelfService.MaxAuthenticationAge())
}
