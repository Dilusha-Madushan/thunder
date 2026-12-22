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
  reactSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/react/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      className: 'sidebar-section-icon-apis',
      items: [
        {
          type: 'category',
          label: 'Contexts',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/react/apis/contexts/thunderid-provider',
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
                  id: 'sdks-and-tools/react/apis/components/sign-in-button',
                  label: '<SignInButton />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/sign-out-button',
                  label: '<SignOutButton />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/sign-up-button',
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
                  id: 'sdks-and-tools/react/apis/components/signed-in',
                  label: '<SignedIn />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/signed-out',
                  label: '<SignedOut />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/loading',
                  label: '<Loading />',
                },
              ],
            },
            {
              type: 'category',
              label: 'Delegated Admin Components',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/shared-flow-list',
                  label: '<SharedFlowList />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/flow-variables-form',
                  label: '<FlowVariablesForm />',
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
                  id: 'sdks-and-tools/react/apis/components/user-dropdown',
                  label: '<UserDropdown />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/user-profile',
                  label: '<UserProfile />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/user',
                  label: '<User />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/change-credential',
                  label: '<ChangeCredential />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/organization-unit-switcher',
                  label: '<OrganizationUnitSwitcher />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/personal-agent-list',
                  label: '<PersonalAgentList />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/personal-agent-details',
                  label: '<PersonalAgentDetails />',
                },
              ],
            },
            {
              type: 'category',
              label: 'Consent Components',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/consent',
                  label: '<Consent />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/consent-authorization-detail',
                  label: '<ConsentAuthorizationDetail />',
                },
                {
                  type: 'doc',
                  id: 'sdks-and-tools/react/apis/components/consent-detail-field',
                  label: '<ConsentDetailField />',
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Hooks',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/react/apis/hooks/use-thunderid',
              label: 'useThunderID()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/react/apis/hooks/management-hooks',
              label: 'Management Hooks',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/react/apis/hooks/use-consent-detail-field',
              label: 'useConsentDetailField()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/react/apis/hooks/use-flow-variables',
              label: 'useFlowVariables()',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.reactSdkSidebar;
