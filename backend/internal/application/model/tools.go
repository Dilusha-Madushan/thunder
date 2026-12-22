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

package model

// ApplicationListOutput represents the output for list_applications tool.
type ApplicationListOutput struct {
	TotalCount   int                        `json:"total_count" jsonschema:"Total number of applications available."`
	Applications []BasicApplicationResponse `json:"applications" jsonschema:"List of applications."`
}

// ApplicationListInput represents the optional scope of the list_applications tool.
type ApplicationListInput struct {
	ProjectID  string `json:"projectId,omitempty" jsonschema:"Project ID. Lists its applications, within ouId if set."`
	OUID       string `json:"ouId,omitempty" jsonschema:"Organization unit ID whose applications to list."`
	IncludeAll bool   `json:"includeAll,omitempty" jsonschema:"Without projectId or ouId, list project apps too."`
}

// ClientIDInput represents input for client ID-based lookups.
type ClientIDInput struct {
	ClientID string `json:"client_id" jsonschema:"OAuth client ID to search for"`
}
