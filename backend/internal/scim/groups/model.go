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

package groups

import (
	"encoding/json"

	scim "github.com/thunder-id/thunderid/internal/scim/common"
)

// SCIMGroupMember represents a member in a SCIM Group resource.
type SCIMGroupMember struct {
	Value   string `json:"value"`
	Ref     string `json:"$ref,omitempty"`
	Display string `json:"display,omitempty"`
	Type    string `json:"type,omitempty"`
}

// SCIMGroup is the SCIM wire representation of a ThunderID group resource.
type SCIMGroup struct {
	ID          string            `json:"id"`
	Schemas     []string          `json:"schemas"`
	DisplayName string            `json:"displayName"`
	Members     []SCIMGroupMember `json:"members"`
	Meta        scim.SCIMMeta     `json:"meta"`
}

// SCIMGroupListResponse is the SCIM ListResponse envelope for Group resources.
type SCIMGroupListResponse struct {
	Schemas      []string    `json:"schemas"`
	TotalResults int         `json:"totalResults"`
	StartIndex   int         `json:"startIndex"`
	ItemsPerPage int         `json:"itemsPerPage"`
	Resources    []SCIMGroup `json:"Resources"`
}

// scimGroupPatchOp is a single operation in a PATCH request.
type scimGroupPatchOp struct {
	Op    string          `json:"op"` // "add", "remove", "replace"
	Path  string          `json:"path,omitempty"`
	Value json.RawMessage `json:"value,omitempty"`
}

// scimGroupPatchRequest is the top-level PATCH body.
type scimGroupPatchRequest struct {
	Schemas    []string           `json:"schemas"`
	Operations []scimGroupPatchOp `json:"Operations"`
}

// scimGroupPayload is the parsed, validated result of a SCIM Group POST/PUT request body.
type scimGroupPayload struct {
	DisplayName string
	Members     []SCIMGroupMember
}

// scimGroupPatchTarget identifies which attribute a validated PATCH action applies to.
const (
	scimGroupPatchTargetDisplayName = "displayName"
	scimGroupPatchTargetMembers     = "members"
)

// SCIMGroupPatchAction represents a validated PATCH operation on a group.
type SCIMGroupPatchAction struct {
	// Op is one of scimPatchOpAdd, scimPatchOpRemove, scimPatchOpReplace.
	Op string
	// Target is one of scimGroupPatchTargetDisplayName, scimGroupPatchTargetMembers.
	Target string
	// DisplayName holds the new value when Target is scimGroupPatchTargetDisplayName.
	DisplayName string
	// FilterValue holds the member id extracted from a members[value eq "<id>"] path,
	// used for a filtered remove. Empty for an unfiltered members op.
	FilterValue string
	// Members holds the member list for add/replace ops targeting members.
	Members []SCIMGroupMember
}
