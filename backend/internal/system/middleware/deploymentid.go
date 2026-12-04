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

	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/internal/system/deployment"
)

// DeploymentIDMiddleware puts the deployment id this request acts for on its context, so that the
// stores below read it from one place instead of each reaching for the configuration themselves.
//
// It runs for every request, so a store can rely on the context carrying an id and treat a context
// without one as what it is: a background operation rather than a request.
func DeploymentIDMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if id := deploymentIDForRequest(r); id != "" {
			r = r.WithContext(deployment.WithID(r.Context(), id))
		}
		next.ServeHTTP(w, r)
	})
}

// deploymentIDForRequest returns the deployment id a request acts for.
//
// This server holds one deployment, so every request acts for the configured identifier. It is a
// function of the request rather than a constant because that is the single point a build serving
// more than one deployment changes: it derives the id per request instead, and everything
// downstream is unaffected, because everything downstream already reads the id from the context.
//
// Whatever a multi-deployment build derives it from has to be something the caller cannot choose.
// A request header is not: it is attacker controlled, so honoring one would let any caller name
// another deployment and read its rows. The id has to come from something already authenticated,
// such as a verified claim in the caller's token.
var deploymentIDForRequest = func(_ *http.Request) string {
	if !config.IsServerRuntimeInitialized() {
		return ""
	}
	return config.GetServerRuntime().Config.Server.Identifier
}
