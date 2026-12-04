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

package attributecache

import "encoding/json"

// withSessionGrants returns the attributes to store: any attribute named sessionGrantsKey is dropped,
// and grants, when present, are stored under it.
func withSessionGrants(attributes map[string]interface{}, grants *SessionGrants) map[string]interface{} {
	stored := make(map[string]interface{}, len(attributes)+1)
	for key, value := range attributes {
		if key != sessionGrantsKey {
			stored[key] = value
		}
	}
	if grants != nil {
		stored[sessionGrantsKey] = grants
	}
	return stored
}

// splitSessionGrants removes the session grants stored under sessionGrantsKey from attributes and
// returns them, or nil when there are none.
func splitSessionGrants(attributes map[string]interface{}) (*SessionGrants, error) {
	value, ok := attributes[sessionGrantsKey]
	if !ok {
		return nil, nil
	}
	delete(attributes, sessionGrantsKey)
	if value == nil {
		return nil, nil
	}

	encoded, err := json.Marshal(value)
	if err != nil {
		return nil, err
	}

	var grants SessionGrants
	if err := json.Unmarshal(encoded, &grants); err != nil {
		return nil, err
	}

	return &grants, nil
}
