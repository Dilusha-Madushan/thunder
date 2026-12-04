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

package group

// systemFlowGroupDeletePre is the system flow a group deletion runs before the group is removed.
const systemFlowGroupDeletePre = "system-group-delete-pre"

// The system flow removing a group member runs before the removal is written, and the input naming the
// member it acts on.
const (
	systemFlowGroupMembershipRemovalPre = "system-group-membership-removal-pre"
	systemFlowInputMember               = "targetMemberId"
)

// Group MCP tool defaults.
const (
	// groupDetailMembers is the section get_group adds only when asked.
	groupDetailMembers = "members"
	// defaultOUHandle is the handle of the organization unit a group is created in when none is named.
	defaultOUHandle = "default"
	// defaultGroupPageSize is the number of groups a list returns when no limit is given.
	defaultGroupPageSize = 30
)

// maxProjectIDLength is the length of the PROJECT_ID column of GROUP. A longer project ID names no project.
const maxProjectIDLength = 36

// projectIDQueryParam is the query parameter that lists the groups of one project.
const projectIDQueryParam = "projectId"
