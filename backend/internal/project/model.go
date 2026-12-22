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

package project

import (
	"time"

	"github.com/thunder-id/thunderid/internal/system/utils"
)

// Project is a group of identity configuration. Every project includes the system organization unit.
type Project struct {
	ID           string    `json:"id"`
	Handle       string    `json:"handle"`
	DisplayName  string    `json:"displayName"`
	Description  string    `json:"description,omitempty"`
	ManagedTypes []string  `json:"managedTypes"`
	CreatedAt    time.Time `json:"createdAt"`
}

// ProjectRequest is the body of a create or update project request.
// ID is honored only on create, so a caller that manages projects across systems can keep one ID.
type ProjectRequest struct {
	ID           string   `json:"id,omitempty"`
	Handle       string   `json:"handle"`
	DisplayName  string   `json:"displayName"`
	Description  string   `json:"description,omitempty"`
	ManagedTypes []string `json:"managedTypes,omitempty"`
}

// ProjectListResponse is a page of projects.
type ProjectListResponse struct {
	TotalResults int          `json:"totalResults"`
	StartIndex   int          `json:"startIndex"`
	Count        int          `json:"count"`
	Projects     []Project    `json:"projects"`
	Links        []utils.Link `json:"links"`
}
