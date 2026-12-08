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

import type {Member} from './group';

/**
 * Request payload for creating a new group.
 */
export interface CreateGroupRequest {
  /** Display name of the group */
  name: string;
  /** Optional description */
  description?: string;
  /** ID of the organization unit this group belongs to; the system organization unit when omitted */
  ouId?: string;
  /** Places the group in the project, in the system organization unit unless `ouId` names one of the project's */
  projectId?: string;
  /** Optional initial members */
  members?: Member[];
}

/**
 * Request payload for updating a group.
 */
export interface UpdateGroupRequest {
  /** Display name of the group */
  name: string;
  /** Optional description */
  description?: string;
  /** ID of the organization unit this group belongs to */
  ouId: string;
  /** Members of the group */
  members?: Member[];
}
/**
 * Pagination parameters for group list queries.
 */
export interface GroupListParams {
  /** Maximum number of records to return */
  limit?: number;
  /** Number of records to skip */
  offset?: number;
  /** Filter expression, for example `ouId eq "<id>"` */
  filter?: string;
  /** Lists only the groups of this project */
  projectId?: string;
  /** Without a project, also lists the groups of a project, which the control plane otherwise leaves out */
  includeAll?: boolean;
}
