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

import "context"

// SignInBoundary is where a sign-in may land: one OU when OUID is set, else wherever ApplicationID is accessible.
// EntityID is the subject signed in so far, or empty before sign-in.
type SignInBoundary struct {
	OUID          string
	ApplicationID string
	EntityID      string
}

type signInBoundaryContextKey struct{}

// WithSignInBoundary returns a context carrying the sign-in boundary of the current authentication.
func WithSignInBoundary(ctx context.Context, b SignInBoundary) context.Context {
	return context.WithValue(ctx, signInBoundaryContextKey{}, b)
}

// SignInBoundaryFrom returns the sign-in boundary carried on the context. The second return value
// reports whether one was set; callers must skip the boundary check when it was not.
func SignInBoundaryFrom(ctx context.Context) (SignInBoundary, bool) {
	b, ok := ctx.Value(signInBoundaryContextKey{}).(SignInBoundary)
	return b, ok
}
