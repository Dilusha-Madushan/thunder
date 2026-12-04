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

package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/thunder-id/thunderid/internal/system/deployment"
)

// The point of the middleware is that a handler, and every store below it, can read the id from the
// context instead of reaching for the configuration.
func TestDeploymentIDMiddlewarePutsTheIDOnTheContext(t *testing.T) {
	original := deploymentIDForRequest
	deploymentIDForRequest = func(*http.Request) string { return "acme" }
	t.Cleanup(func() { deploymentIDForRequest = original })

	var seen string
	var carried bool
	handler := DeploymentIDMiddleware(http.HandlerFunc(func(_ http.ResponseWriter, r *http.Request) {
		seen = deployment.Resolve(r.Context())
		carried = seen != ""
	}))

	handler.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest(http.MethodGet, "/anything", nil))

	if !carried || seen != "acme" {
		t.Fatalf("expected the request to carry acme, got (%q, %v)", seen, carried)
	}
}

// With no identifier configured, the context is left alone rather than carrying an empty id, so a
// store falls back to its own configured value exactly as it did before.
func TestDeploymentIDMiddlewareLeavesTheContextAloneWithoutAnIdentifier(t *testing.T) {
	original := deploymentIDForRequest
	deploymentIDForRequest = func(*http.Request) string { return "" }
	t.Cleanup(func() { deploymentIDForRequest = original })

	var carried bool
	handler := DeploymentIDMiddleware(http.HandlerFunc(func(_ http.ResponseWriter, r *http.Request) {
		carried = deployment.Resolve(r.Context()) != ""
	}))

	handler.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest(http.MethodGet, "/anything", nil))

	if carried {
		t.Fatal("expected no deployment id on the context when none is configured")
	}
}
