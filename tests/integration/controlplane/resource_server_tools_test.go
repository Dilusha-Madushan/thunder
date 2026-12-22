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
	"fmt"
	"time"

	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

// A caller who may change resource servers but not view them makes the same changes through the MCP tools as
// through the API: changing a resource server, its permissions and deleting it need only the permission to make
// the change.
func (ts *ControlPlaneTestSuite) TestResourceServerToolsNeedOnlyTheChangePermission() {
	identifier := fmt.Sprintf("https://cp-rs-tools-%d.example.com/orders", time.Now().UnixNano())
	id, err := testutils.CreateResourceServerWithActions(testutils.ResourceServer{
		Name: unique("CP resource server tools"), Identifier: identifier, OUID: ts.ouID}, nil)
	ts.Require().NoError(err)
	ts.T().Cleanup(func() {
		if found, err := testutils.GetResourceServerByIdentifier(identifier); err == nil && found != "" {
			_ = testutils.DeleteResourceServerWithChildren(found)
		}
	})
	token := ts.harnessToken(testutils.MCPResourceServerChangeTokenEnv)

	ts.Contains(ts.callMCPTool(token, "get_resource_server", map[string]any{"id": id}), `"isError":true`,
		"the token may not view resource servers")

	message := ts.callMCPTool(token, "update_resource_server", map[string]any{"id": id,
		"description": "Changed without view"})
	ts.NotContains(message, `"isError":true`, message)
	ts.Contains(message, "Changed without view")

	message = ts.callMCPTool(token, "update_resource_server_permissions", map[string]any{
		"resourceServer": identifier, "add": []string{"orders:read", "orders:write"}})
	ts.NotContains(message, `"isError":true`, message)
	ts.Contains(message, `"orders:write"`)

	message = ts.callMCPTool(token, "update_resource_server_permissions", map[string]any{
		"resourceServer": identifier, "remove": []string{"orders"}})
	ts.NotContains(message, `"isError":true`, message)

	message = ts.callMCPTool(token, "delete_resource_server", map[string]any{"id": id})
	ts.NotContains(message, `"isError":true`, message)
	_, err = testutils.GetResourceServerByIdentifier(identifier)
	ts.Error(err, "the resource server must be gone")
}
