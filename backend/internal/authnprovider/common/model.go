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

import "github.com/thunder-id/thunderid/pkg/thunderidengine/providers"

// SessionValues is what a federated sign-in grants the session without storing it on the account.
type SessionValues struct {
	// Attributes holds the attribute values that win over the stored ones for the session.
	Attributes map[string]interface{}
	// GroupIDs holds the session groups, and GroupIDsWithAncestors the same groups with their
	// ancestors.
	GroupIDs              []string
	GroupIDsWithAncestors []string
	// RoleIDs holds the session roles.
	RoleIDs []string
	// Permissions holds the permissions the authorization mapping grants directly.
	Permissions []providers.AuthorizationTarget
}
