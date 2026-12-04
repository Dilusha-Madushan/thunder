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

package importexport

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"

	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

// An application's passkey allowed origins are stored by an import, on create and on update.
func (suite *ImportExportErrorSuite) TestImportApplicationKeepsPasskeyAllowedOrigins() {
	appID := newImportUUID(suite)
	defer func() { _ = testutils.DeleteApplication(appID) }()
	content := fmt.Sprintf("resource_type: application\nid: %s\nname: %q\ntype: custom\nouHandle: default\n"+
		"passkeyAllowedOrigins:\n  - %s\n", appID, "Import Passkey App "+appID[:8], testutils.TestServerURL)
	payload := suite.importBody(testutils.ImportRequest{Content: content, Options: runtimeOptions()})

	for _, operation := range []string{"create", "update"} {
		status, body := suite.postJSON(suite.client, "/import", payload)
		suite.Require().Equal(http.StatusOK, status, "body: %s", body)
		var resp testutils.ImportResponse
		suite.Require().NoError(json.Unmarshal(body, &resp))
		suite.Require().Len(resp.Results, 1, "body: %s", body)
		suite.Require().Equal("success", resp.Results[0].Status, "body: %s", body)
		suite.Require().Equal(operation, resp.Results[0].Operation)

		suite.Equal([]string{testutils.TestServerURL}, suite.getApplication(appID).PasskeyAllowedOrigins,
			"after %s", operation)
	}
}

// getApplication reads an application through the management API.
func (suite *ImportExportErrorSuite) getApplication(appID string) testutils.Application {
	resp, err := suite.client.Get(testutils.TestServerURL + "/applications/" + appID)
	suite.Require().NoError(err)
	defer func() { _ = resp.Body.Close() }()
	body, err := io.ReadAll(resp.Body)
	suite.Require().NoError(err)
	suite.Require().Equal(http.StatusOK, resp.StatusCode, "body: %s", body)

	var app testutils.Application
	suite.Require().NoError(json.Unmarshal(body, &app))
	return app
}
