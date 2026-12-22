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

package common

// RuntimeDataOrShared returns a frame-local runtime value when it is present, otherwise the
// corresponding cross-frame shared value.
func RuntimeDataOrShared(runtimeData, sharedRuntimeData map[string]string, key string) string {
	value, _ := LookupRuntimeDataOrShared(runtimeData, sharedRuntimeData, key)
	return value
}

// LookupRuntimeDataOrShared is RuntimeDataOrShared that also reports whether either map holds the key,
// for a key whose presence matters even when its value is empty.
func LookupRuntimeDataOrShared(runtimeData, sharedRuntimeData map[string]string, key string) (string, bool) {
	if value, ok := runtimeData[key]; ok {
		return value, true
	}
	value, ok := sharedRuntimeData[key]
	return value, ok
}
