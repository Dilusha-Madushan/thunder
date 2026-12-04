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

package projectscope

// Error codes the project service returns when it checks the organization unit of a resource in a project.
// Services on either plane match them here, without linking the Control Plane only project package.
const (
	// ProjectNotFoundErrorCode is returned when no project exists with the given ID.
	ProjectNotFoundErrorCode = "PRJ-1002"
	// OUNotInProjectErrorCode is returned when an organization unit is outside the project.
	OUNotInProjectErrorCode = "PRJ-1010"
)
