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

import "net/http"

// The SSO session timeouts are authored on a Control Plane, though it runs no sessions: the section is
// served with its defaults in effect, and an export carries only what was set, so a gateway's own
// defaults apply to the rest.
func (ts *ControlPlaneTestSuite) TestTheSessionSectionIsAuthoredHere() {
	var names []string
	status, raw := ts.call(http.MethodGet, "/server-config", nil, &names)
	ts.Require().Equal(http.StatusOK, status, string(raw))
	ts.Contains(names, "session", "the Control Plane must serve the session section")

	var layers struct {
		Merged map[string]int64 `json:"merged"`
	}
	status, raw = ts.call(http.MethodGet, "/server-config/session", nil, &layers)
	ts.Require().Equal(http.StatusOK, status, string(raw))
	ts.Equal(map[string]int64{"idleTimeoutSeconds": 7200, "absoluteTimeoutSeconds": 86400}, layers.Merged)

	defer ts.call(http.MethodPut, "/server-config/session", map[string]any{}, nil)
	status, raw = ts.call(http.MethodPut, "/server-config/session", map[string]any{"idleTimeoutSeconds": 1800}, nil)
	ts.Require().Equal(http.StatusOK, status, string(raw))

	var exported struct {
		Resources string `json:"resources"`
	}
	status, raw = ts.call(http.MethodPost, "/export", map[string]any{"serverConfigs": []string{"session"}},
		&exported)
	ts.Require().Equal(http.StatusOK, status, string(raw))
	ts.Regexp(`idleTimeoutSeconds"?:\s*1800\b`, exported.Resources, "the export must carry the written timeout")
	ts.NotContains(exported.Resources, "absoluteTimeoutSeconds", "the export must carry only what was set")
}
