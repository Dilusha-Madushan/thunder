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

	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

// The Control Plane writes an audit line for each theme and layout it creates, updates and deletes, with
// the administrator the trusted issuer's token names as the actor and nothing of the theme or layout but
// its ID. It writes its output to the server log only when a test started it, so the test restarts it
// first.
func (ts *ControlPlaneTestSuite) TestThemeAndLayoutChangesAreAudited() {
	ts.Require().NoError(testutils.RestartServer(), "the Control Plane must restart so its output is captured")
	reader := testutils.NewAuditLogReader()
	ts.Require().NoError(reader.Reset())

	// Themes and layouts on the Control Plane belong to a project, so they are created in the Default project.
	for _, resource := range []struct{ kind, path, projectID string }{
		{"theme", "/design/themes", defaultProjectID},
		{"layout", "/design/layouts", defaultProjectID},
	} {
		handle := unique("cp-audit-" + resource.kind)
		displayName := unique("CpAuditDesignName")
		content := map[string]any{"colors": map[string]any{"primary": "#c0ffee"}}
		var created struct {
			ID string `json:"id"`
		}
		body := map[string]any{
			"handle": handle, "displayName": displayName, "projectId": resource.projectID, resource.kind: content,
		}
		status, raw := ts.call(http.MethodPost, resource.path, body, &created)
		ts.Require().Equal(http.StatusCreated, status, string(raw))
		ts.Require().NotEmpty(created.ID)
		ts.T().Cleanup(func() { ts.call(http.MethodDelete, resource.path+"/"+created.ID, nil, nil) })
		status, raw = ts.call(http.MethodPut, resource.path+"/"+created.ID, map[string]any{
			"displayName": displayName, resource.kind: content,
		}, nil)
		ts.Require().Equal(http.StatusOK, status, string(raw))
		status, raw = ts.call(http.MethodDelete, resource.path+"/"+created.ID, nil, nil)
		ts.Require().Equal(http.StatusNoContent, status, string(raw))

		ref := testutils.AuditRef{Type: resource.kind, ID: created.ID}
		for _, action := range []string{"create", "update", "delete"} {
			event := resource.kind + "." + action
			line, err := reader.Await(func(line testutils.AuditLine) bool {
				return line.Event == event && line.Target == ref
			})
			ts.Require().NoError(err, event)
			ts.Equal(ref, line.Subject, event)
			ts.Equal(testutils.AuditRef{Type: "user", ID: testutils.TrustedIssuerAdminSubject}, line.Actor, event)
			ts.Equal(map[string]string{"result": "succeeded"}, line.Outcome, event)
			ts.NotContains(line.Raw, handle, "the handle is not recorded")
			ts.NotContains(line.Raw, displayName, "the display name is not recorded")
			ts.NotContains(line.Raw, "#c0ffee", "no content is recorded")
		}
	}
}
