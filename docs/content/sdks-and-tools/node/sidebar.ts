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

import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebar: SidebarsConfig = {
  nodeSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/node/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Clients',
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/clients/thunderid-node-client',
            },
          ],
        },
        {
          type: 'category',
          label: 'Configuration',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/config/thunderid-node-config',
            },
          ],
        },
        {
          type: 'category',
          label: 'Utilities',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/cookie-config',
              label: 'CookieConfig',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/cookie-options',
              label: 'CookieOptions',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/generate-session-id',
              label: 'generateSessionId()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/get-session-cookie-options',
              label: 'getSessionCookieOptions()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/logged-out-sessions',
              label: 'LoggedOutSessions',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/parse-update-me-agent-request',
              label: 'parseUpdateMeAgentRequest()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/node/apis/utilities/storage',
              label: 'Storage',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.nodeSdkSidebar;
