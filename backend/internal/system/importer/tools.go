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

package importer

import (
	"context"
	"fmt"

	"github.com/modelcontextprotocol/go-sdk/mcp"
)

// RegisterMCPTools registers the import as an MCP tool that answers as POST /import does.
func RegisterMCPTools(server *mcp.Server, service ImportServiceInterface) {
	destructive := true
	mcp.AddTool(server, &mcp.Tool{
		Name: "import_configuration",
		Description: `Import declarative YAML into this deployment, as POST /import does: create or update each ` +
			`resource in content, filling its placeholders from variables, and remove the resources in deletions. ` +
			`Run it with dryRun first and show the user what it would change.`,
		Annotations: &mcp.ToolAnnotations{DestructiveHint: &destructive},
	}, func(ctx context.Context, _ *mcp.CallToolRequest, in ImportRequest) (
		*mcp.CallToolResult, *ImportResponse, error) {
		imported, svcErr := service.ImportResources(ctx, &in)
		if svcErr != nil {
			reason := svcErr.ErrorDescription.DefaultValue
			if reason == "" {
				reason = svcErr.Error.DefaultValue
			}
			return nil, nil, fmt.Errorf("failed to import: %s (%s)", reason, svcErr.Code)
		}
		return nil, imported, nil
	})
}
