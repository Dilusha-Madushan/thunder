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
 * Query key constants for applications feature cache management.
 */
const ApplicationQueryKeys = {
  /**
   * Base key for all application-related queries
   */
  APPLICATIONS: 'applications',
  /**
   * Key for a single application query
   */
  APPLICATION: 'application',
  /**
   * Key for a quickstart guide fetched from the docs site
   */
  QUICKSTART_GUIDE: 'application-quickstart-guide',
  /**
   * Key for a coding agent prompt fetched from the docs site
   */
  CODING_AGENT_PROMPT: 'application-coding-agent-prompt',
  /**
   * Key for the released archive of a sample app
   */
  SAMPLE_RELEASE: 'application-sample-release',
  /**
   * Key for what an application's field holds in one environment
   */
  ENVIRONMENT_VALUE: 'application-environment-value',
} as const;

export default ApplicationQueryKeys;
