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

const ResourceServerQueryKeys = {
  RESOURCE_SERVERS: 'resource-servers',
  RESOURCE_SERVER: 'resource-server',
  RESOURCES: 'resources',
  RESOURCE: 'resource',
  SERVER_ACTIONS: 'server-actions',
  RESOURCE_ACTIONS: 'resource-actions',
  SERVER_CONFIG: 'server-config',
  DEFAULT_RESOURCE_SERVER: 'defaultResourceServer',
  AUTHZEN_PDP_CONNECTIONS: 'authZENPDPConnections',
} as const;

export default ResourceServerQueryKeys;
