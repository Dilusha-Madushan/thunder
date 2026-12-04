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

import (
	"context"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type currentRequestContextKey struct{}

// WithCurrentRequest returns a context carrying the HTTP request driving the current flow step so
// flow executors can resolve current-request placeholders. It is transient: it rides on the context
// for one execution and never persists with the flow context.
func WithCurrentRequest(ctx context.Context, req *providers.CurrentRequest) context.Context {
	if req == nil {
		return ctx
	}
	return context.WithValue(ctx, currentRequestContextKey{}, req)
}

// CurrentRequestFrom returns the current flow step's HTTP request carried on the context, or nil
// when none was attached.
func CurrentRequestFrom(ctx context.Context) *providers.CurrentRequest {
	if ctx == nil {
		return nil
	}
	req, _ := ctx.Value(currentRequestContextKey{}).(*providers.CurrentRequest)
	return req
}
