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

const DeployQueryKeys = {
  GATEWAYS: 'deploy-gateways',
  VERSIONS: 'deploy-versions',
  VERSION: 'deploy-version',
  APPLIED_VERSION: 'deploy-applied-version',
  APPLIED_CONFIGURATION: 'deploy-applied-configuration',
  MASTER: 'deploy-master',
  MASTER_HISTORY: 'deploy-master-history',
  RESOURCE_HISTORY: 'deploy-resource-history',
  VALUES: 'deploy-values',
  APPLY_CHECK: 'deploy-apply-check',
  RUNNING_REFERENCES: 'deploy-running-references',
  PIPELINE: 'deploy-pipeline',
  AUTO_APPLY: 'deploy-auto-apply',
  MAX_RUNTIMES: 'deploy-max-runtimes',
  PROJECTS: 'deploy-projects',
  PROJECT_STATUS: 'deploy-project-status',
} as const;

export default DeployQueryKeys;
