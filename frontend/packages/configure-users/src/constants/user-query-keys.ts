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

/**
 * Query key constants for users feature cache management.
 */
const UserQueryKeys = {
  /**
   * Base key for user list queries.
   */
  USERS: 'users',
  /**
   * Key for a single user query.
   */
  USER: 'user',
  /**
   * Key for a user usages query.
   */
  USER_USAGES: 'user-usages',
  /**
   * Key for a user's owned agents query.
   */
  USER_OWNED_AGENTS: 'user-owned-agents',
  /**
   * Key for the roles assigned to a user.
   */
  USER_ROLES: 'user-roles',
  /**
   * Key for the roles a user can be given.
   */
  ASSIGNABLE_ROLES: 'user-assignable-roles',
  /**
   * Key for the handles of the flows the server configures for each action.
   */
  ADMINISTRATION_FLOW_HANDLES: 'administration-flow-handles',
  /**
   * Base key for user type list queries.
   */
  USER_TYPES: 'userTypes',
  /**
   * Key for a single user type query.
   */
  USER_TYPE: 'userType',
} as const;

export default UserQueryKeys;
