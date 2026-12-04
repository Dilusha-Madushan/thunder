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

package deviceauth

import "errors"

var (
	// ErrDeviceAuthRequestNotFound is returned when a device authorization request is not found.
	ErrDeviceAuthRequestNotFound = errors.New("device authorization request not found")
	// ErrDeviceAuthUserCodeCollision is returned when a user code is already in use.
	ErrDeviceAuthUserCodeCollision = errors.New("device authorization user code already exists")
	// ErrDeviceAuthDeviceCodeCollision is returned when a device code is already in use.
	ErrDeviceAuthDeviceCodeCollision = errors.New("device authorization device code already exists")
	// ErrDeviceAuthRequestIDCollision is returned when a device request ID is already in use.
	ErrDeviceAuthRequestIDCollision = errors.New("device authorization request ID already exists")
)
