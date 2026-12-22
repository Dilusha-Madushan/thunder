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
  nextjsSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/nextjs/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/thunderid-provider',
          label: '<ThunderIDProvider />',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/middleware',
          label: 'Middleware',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/server-actions',
          label: 'Server Actions',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/backchannel-logout',
          label: 'Back-Channel Logout',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/bff',
          label: 'Backend for Frontend',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/nextjs/apis/configuration',
          label: 'Configuration',
        },
        {
              type: 'category',
              label: 'Components',
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: 'User Self-care Components',
                  collapsed: false,
                  items: [
                    {
                      type: 'doc',
                      id: 'sdks-and-tools/nextjs/apis/components/change-credential',
                      label: '<ChangeCredential />',
                    },
                    {
                      type: 'doc',
                      id: 'sdks-and-tools/nextjs/apis/components/organization-unit-switcher',
                      label: '<OrganizationUnitSwitcher />',
                    },
                    {
                      type: 'doc',
                      id: 'sdks-and-tools/nextjs/apis/components/personal-agent-list',
                      label: '<PersonalAgentList />',
                    },
                    {
                      type: 'doc',
                      id: 'sdks-and-tools/nextjs/apis/components/personal-agent-details',
                      label: '<PersonalAgentDetails />',
                    },
                  ],
                },
              ],
        },
      ],
    },
  ],
};

export default sidebar.nextjsSdkSidebar;
