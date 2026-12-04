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

package authzdetailexec

import (
	"encoding/json"

	"github.com/google/jsonschema-go/jsonschema"

	"github.com/thunder-id/thunderid/internal/authzdetail/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// processorRequest is the batched body posted to a processor endpoint, named after AuthZEN.
type processorRequest struct {
	Subject  processorEntity   `json:"subject"`
	Client   processorEntity   `json:"client"`
	Resource string            `json:"resource"`
	Details  []processorDetail `json:"details"`
}

// processorEntity identifies the subject or the client of a processor request.
type processorEntity struct {
	Type string `json:"type"`
	ID   string `json:"id"`
}

// processorDetail is one detail of a processor request, with the identifier its result refers back to.
type processorDetail struct {
	DetailID    string          `json:"detailId"`
	Type        string          `json:"type"`
	TypeVersion int             `json:"typeVersion"`
	Detail      json.RawMessage `json:"detail"`
}

// processorResponse is a processor's answer, one result per detail of the request.
type processorResponse struct {
	Results []processorResult `json:"results"`
}

// processorResult is a processor's decision on one detail; patch keys are JSON Pointers.
type processorResult struct {
	DetailID string                     `json:"detailId"`
	Decision *bool                      `json:"decision"`
	Patch    map[string]json.RawMessage `json:"patch,omitempty"`
	Context  processorResultContext     `json:"context,omitempty"`
}

// processorResultContext carries the reasons for a decision; reason_admin is only logged.
type processorResultContext struct {
	ReasonUser  string `json:"reason_user,omitempty"`
	ReasonAdmin string `json:"reason_admin,omitempty"`
}

// resolvedTypes holds a request's registered types with their compiled schemas and policies.
type resolvedTypes struct {
	byValue  map[string]providers.AuthorizationDetailType
	schemas  map[string]*jsonschema.Resolved
	policies map[string]common.FieldPolicies
}
