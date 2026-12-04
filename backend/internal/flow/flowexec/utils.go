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

package flowexec

import (
	"context"
	"time"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// actsForCaller reports whether a flow of flowType acts with the authority of the caller who started it. The
// other flows act for whoever drives them, often an anonymous caller, so their nodes run with the server's
// authority. An unknown type acts for its caller.
func actsForCaller(flowType providers.FlowType) bool {
	switch flowType {
	case providers.FlowTypeAuthentication, providers.FlowTypeRegistration, providers.FlowTypeRecovery,
		providers.FlowTypeSignOut, providers.FlowTypeDeviceGrant, providers.FlowTypeSelf, providers.FlowTypeSystem:
		return false
	default:
		return true
	}
}

// recordsAuthority reports whether a flow of flowType records the caller who started it, to run its later steps
// with. An invitation flow does not: each step runs with the request's own context, the admin's token on the
// admin's steps and the server's authority on the invitee's, and its role step records the admin itself.
func recordsAuthority(flowType providers.FlowType) bool {
	return actsForCaller(flowType) && flowType != providers.FlowTypeInvitation
}

// ssoHandleTTL is how long an SSO handle issued now stays usable: as long as the session it names can
// last. It is zero without SSO sessions, where no handle is issued.
func ssoHandleTTL(ctx context.Context, sessions sessionLifetime) time.Duration {
	if sessions == nil {
		return 0
	}
	return sessions.AbsoluteTimeout(ctx)
}

// requestedMaxAgeKey carries the maximum authentication age a flow start asked for.
type requestedMaxAgeKey struct{}

// withRequestedMaxAge returns a context carrying the maximum authentication age a flow start asked for.
func withRequestedMaxAge(ctx context.Context, maxAge int64) context.Context {
	return context.WithValue(ctx, requestedMaxAgeKey{}, maxAge)
}

// requestedMaxAge returns the maximum authentication age a flow start asked for, if any.
func requestedMaxAge(ctx context.Context) (int64, bool) {
	maxAge, ok := ctx.Value(requestedMaxAgeKey{}).(int64)
	return maxAge, ok
}
