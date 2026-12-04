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

import (
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// AttributeCache represents a cached attribute entry.
type AttributeCache struct {
	// ID is the unique identifier for the cache entry.
	ID string `json:"id"`

	// Attributes contains the cached attributes.
	Attributes map[string]interface{} `json:"attributes"`

	// TTLSeconds is the time-to-live in seconds for this cache entry.
	TTLSeconds int64 `json:"ttlSeconds"`

	// SubjectID is the resource ID of the entity the cached attributes belong to, and
	// SubjectCategory its entity category. They are recorded when the entry is created, where the
	// authentication has just resolved the entity, so a later grant that holds only this entry's ID
	// can report the subject without resolving it again. This matters for a token whose sub claim is
	// mapped to an attribute such as an email address: the resource ID is not recoverable from the
	// token, and this entry is the only server-side record of it. Beyond observability, token exchange
	// reads SubjectID to check the subject with identity governance, which also caps the exchanged
	// token at the subject's lifespan. No authorization decision reads either field, and both may be
	// empty.
	SubjectID       string `json:"subjectId,omitempty"`
	SubjectCategory string `json:"subjectCategory,omitempty"`

	// SessionGrants holds the authorization the sign-in granted for the session without storing it, so
	// a refresh can re-check scopes against it.
	SessionGrants *SessionGrants `json:"-"`
}

// sessionGrantsKey is the reserved attribute the cache service stores SessionGrants under. The service
// drops an attribute of that name on write and moves the grants out of Attributes on read, so it never
// reaches a caller's attributes.
const sessionGrantsKey = "__session_grants"

// SessionGrants is the authorization a federated sign-in granted for the session without storing it on
// the account: session-only groups (without their ancestors, which a refresh resolves) and roles, and
// mapped permissions.
type SessionGrants struct {
	GroupIDs    []string                        `json:"groupIds,omitempty"`
	RoleIDs     []string                        `json:"roleIds,omitempty"`
	Permissions []providers.AuthorizationTarget `json:"permissions,omitempty"`
}
