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

package sso

import "github.com/thunder-id/thunderid/tests/integration/testutils"

// Deleting a user tears down every SSO session that user holds, not just the record. Without this,
// a deleted user's cookie would keep satisfying SSO_CHECK and authorize requests would continue to
// be served for a subject that no longer exists.
//
// The session is proven live before the deletion by a second authorize that skips the credential
// prompt, so the assertion afterwards is a change in behaviour rather than an absence.
func (ts *SSOLogoutTestSuite) TestTerminateBySubject_UserDeletionEndsSSOSessions() {
	username := "sso_terminate_user"
	userID := ts.createUser(username)

	client := ts.newSessionClient()
	ts.login(client, username, "terminate_state_1")
	ts.Require().NotEmpty(ts.ssoCookieNames(client), "an SSO cookie should be set after login")

	// The session is live: this authorize is satisfied without a credential prompt.
	_, executionID := ts.authorize(client, "openid", "terminate_state_2")
	reused := ts.flowExecute(client, map[string]interface{}{"executionId": executionID})
	ts.Require().Equal("COMPLETE", reused.FlowStatus,
		"the session must be live before the deletion for this test to mean anything")

	ts.Require().NoError(testutils.DeleteUser(userID), "failed to delete the user")

	// The same cookie must no longer satisfy SSO: the flow falls back to asking for credentials.
	_, afterExecutionID := ts.authorize(client, "openid", "terminate_state_3")
	after := ts.flowExecute(client, map[string]interface{}{"executionId": afterExecutionID})
	ts.NotEqual("COMPLETE", after.FlowStatus,
		"a deleted user's SSO session must no longer satisfy an authorize request")
}
