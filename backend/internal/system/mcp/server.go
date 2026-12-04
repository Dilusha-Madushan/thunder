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

package mcp

import (
	"context"
	"strings"
	"unicode"

	"github.com/modelcontextprotocol/go-sdk/mcp"

	"github.com/thunder-id/thunderid/internal/system/security"
)

// newServer creates an MCP server that reports a name derived from productName to clients.
func newServer(productName string) *mcp.Server {
	server := mcp.NewServer(&mcp.Implementation{
		Name:    serverName(productName),
		Version: "1.0.0",
	}, nil)
	server.AddReceivingMiddleware(toolPermissionMiddleware)
	return server
}

// serverName derives the MCP server name from the product name. Ex: "Acme IAM" becomes "acme-iam-mcp".
func serverName(productName string) string {
	words := strings.FieldsFunc(strings.ToLower(productName), func(r rune) bool {
		return !unicode.IsLetter(r) && !unicode.IsDigit(r)
	})
	return strings.Join(append(words, "mcp"), "-")
}

// toolPermissionMiddleware refuses a tool call unless the caller holds the permission the tool is
// mapped to, and names an organization unit when it must, as the route table does for a REST call.
func toolPermissionMiddleware(next mcp.MethodHandler) mcp.MethodHandler {
	return func(ctx context.Context, method string, req mcp.Request) (mcp.Result, error) {
		if call, ok := req.(*mcp.CallToolRequest); ok {
			required := security.ResolveMCPToolPermission(call.Params.Name)
			if !security.HasSufficientSystemPermission(security.GetPermissions(ctx), required) ||
				security.LacksOrganizationUnit(ctx) {
				return &mcp.CallToolResult{
					IsError: true,
					Content: []mcp.Content{&mcp.TextContent{
						Text: "The caller is not authorized to call this tool",
					}},
				}, nil
			}
		}
		return next(ctx, method, req)
	}
}
