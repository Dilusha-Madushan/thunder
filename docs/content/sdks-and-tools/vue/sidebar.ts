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
  vueSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/vue/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      className: 'sidebar-section-icon-apis',
      items: [
        {
          type: 'category',
          label: 'Providers',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/vue/apis/providers/thunderid-provider',
              label: '<ThunderIDProvider />',
            },
          ],
        },
        {
          type: 'category',
          label: 'Components',
          collapsed: false,
          items: [
            {
              type: 'category',
              label: 'Action Components',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/sign-in-button',
                  label: '<SignInButton />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/sign-out-button',
                  label: '<SignOutButton />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/sign-up-button',
                  label: '<SignUpButton />',
                },
              ],
            },
            {
              type: 'category',
              label: 'Control Components',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/signed-in',
                  label: '<SignedIn />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/signed-out',
                  label: '<SignedOut />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/loading',
                  label: '<Loading />',
                },
              ],
            },
            {
              type: 'category',
              label: 'User Self-care Components',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/user-dropdown',
                  label: '<UserDropdown />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/user-profile',
                  label: '<UserProfile />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/user',
                  label: '<User />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/change-credential',
                  label: '<ChangeCredential />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/organization-unit-switcher',
                  label: '<OrganizationUnitSwitcher />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/personal-agent-list',
                  label: '<PersonalAgentList />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/vue/apis/components/personal-agent-details',
                  label: '<PersonalAgentDetails />',
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Composables',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/vue/apis/composables/use-thunderid',
              label: 'useThunderID()',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.vueSdkSidebar;
