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
  expressSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/express/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      className: 'sidebar-section-icon-apis',
      items: [
        {
          type: 'category',
          label: 'Middleware',
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/thunderid',
              label: 'thunderID()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/handle-sign-in',
              label: 'handleSignIn()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/handle-sign-out',
              label: 'handleSignOut()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/protect',
              label: 'protect()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/handle-flow',
              label: 'handleFlow()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/handle-backchannel-logout',
              label: 'handleBackchannelLogout()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/middleware/thunderid-bff',
              label: 'thunderIDBff()',
            },
          ],
        },
        {
          type: 'category',
          label: 'Client',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/client/thunderid-express-client',
              label: 'ThunderIDExpressClient',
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
              id: 'sdks-and-tools/express/apis/configuration/express-client-config',
              label: 'ExpressClientConfig',
            },
          ],
        },
        {
          type: 'category',
          label: 'Constants',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/express/apis/constants/cookie-config',
              label: 'CookieConfig',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.expressSdkSidebar;
