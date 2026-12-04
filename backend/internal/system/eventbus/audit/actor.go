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

package audit

import (
	"context"

	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	"github.com/thunder-id/thunderid/internal/system/security"
)

// resolveActor derives the acting principal from the verified security context of ctx. The second
// result is the principal the actor acted for, set when the token carries an act claim (RFC 8693).
func resolveActor(ctx context.Context) (Actor, Ref) {
	subject := security.GetSubject(ctx)
	if subject == "" {
		return Actor{Type: ActorTypeAnonymous}, Ref{}
	}
	if security.IsManagementAPIKey(ctx) {
		return Actor{Type: ActorTypeSystem, ID: subject}, Ref{}
	}
	if act, ok := security.GetAttribute(ctx, serverconst.ActClaimName).(map[string]interface{}); ok {
		if actorID, _ := act[serverconst.SubClaimName].(string); actorID != "" {
			return Actor{Type: ActorTypeAgent, ID: actorID}, Ref{Type: string(subjectType(ctx)), ID: subject}
		}
	}
	return Actor{Type: subjectType(ctx), ID: subject}, Ref{}
}

// subjectType maps the sub_type claim of the token to an actor type. Only client credentials tokens
// carry the claim today, so a token without it is taken for a user; a later change may have every
// token state its subject type, including a user value.
func subjectType(ctx context.Context) ActorType {
	subType, _ := security.GetAttribute(ctx, serverconst.SubTypeClaimName).(string)
	switch ActorType(subType) {
	case ActorTypeApplication, ActorTypeAgent:
		return ActorType(subType)
	default:
		return ActorTypeUser
	}
}
