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

package controlplane

import (
	"net/http"
	"net/http/httptest"
)

// A project's status against a gateway that runs nothing yet says nothing waits to be promoted from it,
// rather than refusing to be read: a new pipeline's later gateways have nothing to promote yet.
func (ts *ControlPlaneTestSuite) TestAProjectsStatusFromAGatewayThatRunsNothingHasNothingWaiting() {
	// A control plane registers one gateway at an address, so each is a stand-in of its own.
	stub := func() *httptest.Server {
		server := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
			w.WriteHeader(http.StatusNotFound)
		}))
		ts.T().Cleanup(server.Close)
		return server
	}
	source := ts.registerGateway(stub())
	target := ts.registerGateway(stub())
	code, raw := ts.call(http.MethodPost, "/configuration-versions", map[string]any{"note": "a version to compare"}, nil)
	ts.Require().Contains([]int{http.StatusCreated, http.StatusOK}, code, string(raw))

	var status struct {
		Project struct {
			Pending  int `json:"pending"`
			Required int `json:"required"`
		} `json:"project"`
		Shared struct {
			Pending int `json:"pending"`
		} `json:"shared"`
	}
	code, raw = ts.call(http.MethodGet,
		"/gateways/"+target+"/project-status?project="+defaultProjectID+"&from="+source, nil, &status)

	ts.Require().Equal(http.StatusOK, code, string(raw))
	ts.Zero(status.Project.Pending, "a change was counted as waiting on a gateway that runs nothing")
	ts.Zero(status.Project.Required)
	ts.Zero(status.Shared.Pending)
}
