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

package users

import (
	"encoding/json"
	"fmt"

	scim "github.com/thunder-id/thunderid/internal/scim/common"
)

// SCIMUser is the SCIM wire representation of a ThunderID user resource.
type SCIMUser struct {
	ID              string                     `json:"id"`
	Schemas         []string                   `json:"schemas"`
	ExtensionURN    string                     `json:"-"`
	Attributes      json.RawMessage            `json:"-"`
	CoreAttrs       map[string]json.RawMessage `json:"-"`
	EnterpriseAttrs json.RawMessage            `json:"-"`
	Meta            scim.SCIMMeta              `json:"meta"`
}

// MarshalJSON produces the SCIM wire JSON for a User resource.
func (u SCIMUser) MarshalJSON() ([]byte, error) {
	type plain struct {
		Schemas []string      `json:"schemas"`
		ID      string        `json:"id"`
		Meta    scim.SCIMMeta `json:"meta"`
	}
	base := plain{
		Schemas: u.Schemas,
		ID:      u.ID,
		Meta:    u.Meta,
	}

	baseBytes, err := json.Marshal(base)
	if err != nil {
		return nil, fmt.Errorf("SCIMUser.MarshalJSON: failed to marshal base: %w", err)
	}

	hasExtension := len(u.Attributes) > 0 && u.ExtensionURN != ""
	hasEnterprise := len(u.EnterpriseAttrs) > 0
	if !hasExtension && !hasEnterprise && len(u.CoreAttrs) == 0 {
		return baseBytes, nil
	}

	// Merge extension attributes under the URN key into the base map.
	var baseMap map[string]json.RawMessage
	if err := json.Unmarshal(baseBytes, &baseMap); err != nil {
		return nil, fmt.Errorf("SCIMUser.MarshalJSON: failed to unmarshal base map: %w", err)
	}
	if len(u.Attributes) > 0 && u.ExtensionURN != "" {
		baseMap[u.ExtensionURN] = u.Attributes
	}
	if len(u.EnterpriseAttrs) > 0 {
		baseMap[scim.SCIMEnterpriseUserSchemaURN] = u.EnterpriseAttrs
	}
	// Merge core attributes directly into the top level
	for k, v := range u.CoreAttrs {
		baseMap[k] = v
	}

	return json.Marshal(baseMap)
}

// SCIMUserListResponse is the SCIM ListResponse envelope for User resources.
type SCIMUserListResponse struct {
	Schemas      []string   `json:"schemas"`
	TotalResults int        `json:"totalResults"`
	StartIndex   int        `json:"startIndex"`
	ItemsPerPage int        `json:"itemsPerPage"`
	Resources    []SCIMUser `json:"Resources"`
}
