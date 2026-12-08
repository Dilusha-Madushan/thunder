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

import (
	"fmt"
	"net/http"
	"net/url"
	"time"

	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

// bulkSessions is how many direct sessions a bulk termination test gives its user, each through an application of its
// own: far more than the back-channel queue it runs with holds.
const bulkSessions = 12

// restartWithBackchannelLimits restarts the server with oauth.logout.backchannel.queue_size and max_in_flight set,
// and restores the oauth section with another restart when the test ends.
func (ts *SSOLogoutTestSuite) restartWithBackchannelLimits(queueSize, maxInFlight int) {
	ts.T().Helper()

	restore, err := testutils.RestartWithOAuthConfig(func(oauth map[string]interface{}) {
		logout, _ := oauth["logout"].(map[string]interface{})
		if logout == nil {
			logout = map[string]interface{}{}
			oauth["logout"] = logout
		}
		backchannel, _ := logout["backchannel"].(map[string]interface{})
		if backchannel == nil {
			backchannel = map[string]interface{}{}
			logout["backchannel"] = backchannel
		}
		backchannel["queue_size"] = queueSize
		backchannel["max_in_flight"] = maxInFlight
	})
	ts.T().Cleanup(func() {
		if restoreErr := restore(); restoreErr != nil {
			ts.T().Logf("cleanup: failed to restore the oauth config: %v", restoreErr)
		}
	})
	ts.Require().NoError(err,
		"failed to restart with a back-channel queue of %d and %d in flight", queueSize, maxInFlight)
}

// TestBulkTermination_LosesNoNotification verifies that ending more of a user's sessions at once than the
// back-channel queue holds still tells the applications about every one of them. It covers both bulk paths, revoking
// all of the user's sessions through the session management API, and deleting the user.
//
// The receiver holds every delivery until the sessions have ended, and only one delivery runs at a time. While the
// first one is held, the dispatcher's four workers each wait for a permit with another session's delivery, since
// each session's application is a relying party of its own, and the queue holds one more. That leaves the other six
// sessions with a full queue, which a bulk termination must not drop.
func (ts *SSOLogoutTestSuite) TestBulkTermination_LosesNoNotification() {
	ts.restartWithBackchannelLimits(1, 1)

	for _, tc := range []struct {
		name string
		end  func(userID string)
	}{
		{"revoke", func(userID string) {
			status, raw, err := testutils.DeleteSessions(testutils.GetHTTPClient(),
				"/sessions?userId="+url.QueryEscape(userID))
			ts.Require().NoError(err)
			ts.Require().Equal(http.StatusOK, status, raw)
		}},
		{"delete", func(userID string) {
			ts.Require().NoError(testutils.DeleteUser(userID), "failed to delete the user")
		}},
	} {
		ts.Run(tc.name, func() {
			username := "sso_bulk_" + tc.name + "_user"
			userID := ts.createUser(username)
			receiver, open := ts.newGatedLogoutReceiver()
			want := make(map[string]bool, bulkSessions)
			for i := range bulkSessions {
				app := ts.createDirectSessionApp(fmt.Sprintf("bulk_%s_%d", tc.name, i), receiver.srv.URL+"/bcl")
				tokens := ts.loginTokensAsClient(ts.newSessionClient(), app.clientID, app.clientSecret, username,
					fmt.Sprintf("bulk_%s_%d", tc.name, i))
				sid, has := ts.sidClaim(tokens.IDToken)
				ts.Require().True(has, "each sign-in records a direct session")
				want[sid] = true
			}

			tc.end(userID)
			open()

			got := make(map[string]bool, bulkSessions)
			for _, logout := range receiver.await(ts, bulkSessions) {
				sid, _ := ts.sidClaim(logout.token)
				got[sid] = true
			}
			ts.Equal(want, got, "the applications are told about every session that ended")
			receiver.quiet(ts, time.Second)
		})
	}
}
