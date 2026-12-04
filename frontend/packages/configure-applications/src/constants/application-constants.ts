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
 * General application constants.
 */
const ApplicationConstants = {
  /**
   * Fallback avatar rendered when an application has no logo set.
   */
  DEFAULT_AVATAR: 'avatar:shape=rounded,variant=anonymous_entity,content=cube,colors=0',

  /**
   * Backend error code (HTTP 400 body code) returned when an application name is already in use.
   */
  DUPLICATE_APP_NAME_ERROR_CODE: 'APP-1020',

  /**
   * The `allowedAgentTypes` entry that allows every agent type, written when agent sign-in is
   * enabled for an application or an agent.
   */
  ALL_AGENT_TYPES: '*',

  /**
   * Length rules the API enforces on the application name, mirrored here so the console can
   * validate before the request is sent. Keep in sync with
   * `backend/internal/application/model/application.go`.
   */
  NAME_MIN_LENGTH: 1,
  NAME_MAX_LENGTH: 100,

  /**
   * The system organization unit, where the API places an application created in a project when none
   * of the project's organization units is picked. The sign-in flow generated for such an application
   * is created there too. Keep in sync with
   * `SystemOUID` in `backend/internal/ou/constants.go`.
   */
  SYSTEM_ORGANIZATION_UNIT_ID: '01900000-0000-7000-8000-000000000001',
} as const;

export default ApplicationConstants;
