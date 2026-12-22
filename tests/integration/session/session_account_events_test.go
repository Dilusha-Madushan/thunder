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

package session

import (
	"net/http"

	"github.com/thunder-id/thunderid/tests/integration/flow/common"
	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

const (
	// suspendedAgentClientID is the client of a delegated agent this test suspends. No other test uses it, since a
	// suspension revokes what the client ID issues until a while after it.
	suspendedAgentClientID = "session_api_suspended_agent_client"

	// The shipped flows that place and lift an agent's suspension.
	agentSuspendFlowHandle   = "default-agent-suspend-flow"
	agentUnsuspendFlowHandle = "default-agent-unsuspend-flow"
)

// runAdministrationFlow runs a shipped administration flow on the subject as the administrator, to completion.
func (ts *SessionAPITestSuite) runAdministrationFlow(handle, subject string) {
	ts.T().Helper()

	flowID, err := testutils.GetFlowIDByHandle(handle, "ADMINISTRATION")
	ts.Require().NoError(err, "the %s flow must ship", handle)
	result, err := common.ExecuteAdministrationFlow(flowID, map[string]string{"subject": subject}, true)
	ts.Require().NoError(err, "failed to execute %s", handle)
	ts.Require().Equal(http.StatusOK, result.StatusCode, "%s was refused: %s", handle, string(result.Body))
	ts.Require().Equal("COMPLETE", result.Step.FlowStatus, "%s did not complete: %s", handle, string(result.Body))
}

// Suspending a delegated agent takes it out of the session of a user it signed in, and the session continues for the
// user's other application.
func (ts *SessionAPITestSuite) TestSuspendingAnAgentTakesItOutOfAUsersSession() {
	const username = "session_api_suspended_agent_user"
	userID := ts.createUser(username)
	agentID := ts.createDelegatedAgent(suspendedAgentClientID)

	browser := ts.newSessionClient()
	tokens := ts.signIn(browser, username, "openid", "suspended_agent_1")
	sessionID := ts.tokenClaim(tokens.IDToken, "sid")
	ts.Require().NotEmpty(sessionID, "the sign-in names its SSO session")
	ts.Require().True(ts.ssoSatisfies(browser, suspendedAgentClientID, "suspended_agent_2"),
		"the agent must sign the user in over SSO for this test to mean anything")
	ts.Require().Equal("1", ts.runtimeCount(`SELECT COUNT(*) FROM "SESSION_PARTICIPANT" WHERE SESSION_ID = '%s' `+
		`AND APP_ID = '%s';`, sessionID, agentID), "the agent takes part in the user's session")

	ts.runAdministrationFlow(agentSuspendFlowHandle, agentID)
	ts.T().Cleanup(func() { ts.runAdministrationFlow(agentUnsuspendFlowHandle, agentID) })

	ts.Equal("0", ts.runtimeCount(`SELECT COUNT(*) FROM "SESSION_PARTICIPANT" WHERE APP_ID = '%s';`, agentID),
		"the agent leaves the user's session")
	ts.Contains(ts.sessionIDsOf(userID), sessionID, "the session continues for the user's other application")
	ts.True(ts.introspectActive(tokens.AccessToken), "the other application's grant stays")
}
