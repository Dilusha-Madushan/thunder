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

package export

import (
	"context"
	"fmt"

	"github.com/modelcontextprotocol/go-sdk/mcp"
)

// RegisterMCPTools registers the export as an MCP tool that answers as POST /export does.
func RegisterMCPTools(server *mcp.Server, service ExportServiceInterface) {
	mcp.AddTool(server, &mcp.Tool{
		Name: "export_configuration",
		Description: `Export resources as declarative YAML, as POST /export does: the resources named by ID, or ` +
			`"*" for every resource of a type. On a control plane values are written as references; elsewhere ` +
			`environment_variables carries the values the YAML refers to, secrets included, so do not repeat it ` +
			`back to the user.`,
		// It changes nothing, but it is not marked read-only: a client runs read-only tools without asking,
		// and an export outside a control plane returns secret values.
	}, func(ctx context.Context, _ *mcp.CallToolRequest, in ExportRequest) (
		*mcp.CallToolResult, *JSONExportResponse, error) {
		exported, svcErr := service.ExportResources(ctx, &in)
		if svcErr != nil {
			reason := svcErr.ErrorDescription.DefaultValue
			if reason == "" {
				reason = svcErr.Error.DefaultValue
			}
			return nil, nil, fmt.Errorf("failed to export: %s (%s)", reason, svcErr.Code)
		}
		answer := &JSONExportResponse{Resources: buildCombinedResources(exported.Files)}
		if exported.EnvFile != nil {
			answer.EnvironmentVariables = exported.EnvFile.Content
		}
		return nil, answer, nil
	})
}
