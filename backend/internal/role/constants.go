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

package role

// Role MCP tool defaults.
const (
	// roleDetailHolders is the section get_role adds only when asked.
	roleDetailHolders = "holders"
	// defaultOUHandle is the handle of the organization unit a role is created in when none is named.
	defaultOUHandle = "default"
	// defaultRolePageSize is the number of roles a list returns when no limit is given.
	defaultRolePageSize = 30
)

// systemFlowRoleDeletePre is the system flow a role deletion runs before the role is removed.
const systemFlowRoleDeletePre = "system-role-delete-pre"

// systemFlowRoleUnsharePre is the system flow revoking a role's scopes in a unit it is unshared from.
const systemFlowRoleUnsharePre = "system-role-unshare-pre"

// projectIDQueryParam is the query parameter that lists the roles of one project.
const projectIDQueryParam = "projectId"

// The role assignment removal pre flow handle, the pre flow revoking a role a sharing policy stops mandating, and
// their assignee and organization unit inputs.
const (
	systemFlowRoleAssignmentRemovalPre = "system-role-assignment-removal-pre"
	systemFlowMandateRemovalPre        = "system-mandated-role-removal-pre"
	systemFlowInputAssignee            = "targetAssigneeId"
	systemFlowInputAssignmentOU        = "targetAssignmentOuId"
)

// MaxRemovedAssignments is the most assignments a single removal request may name.
const MaxRemovedAssignments = 100

// The system flow a role update runs before it drops a permission, and the input carrying the role's new
// permission set.
const (
	systemFlowRolePermissionRemovalPre = "system-role-permission-removal-pre"
	systemFlowInputPermissions         = "targetPermissions"
)
