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
 * General user constants.
 */
const UserConstants = {
  /**
   * Fallback avatar prefix rendered when a user has no picture set. Append the user's initials as `content`.
   */
  DEFAULT_AVATAR_PREFIX: 'avatar:shape=circle,variant=two_letter,colors=0,content=',
  /**
   * Fallback avatar rendered when an owned agent has no logo set, the same one the agent pages use.
   */
  DEFAULT_AGENT_AVATAR: 'avatar:shape=circle,variant=anonymous_entity,content=bot_head,colors=0',
  /**
   * Kind of an agent a user registered for themselves.
   */
  PERSONAL_AGENT_KIND: 'personal-assistant',
  /**
   * Schema property types an administrator can send a verification link for. The shipped flow sends email only.
   */
  ADMIN_VERIFIABLE_TYPES: ['email'] as readonly string[],
} as const;

export default UserConstants;
