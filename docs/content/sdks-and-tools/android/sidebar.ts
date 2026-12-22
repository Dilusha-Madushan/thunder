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
  androidSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/android/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      className: 'sidebar-section-icon-apis',
      items: [
        {
          type: 'doc',
          id: 'sdks-and-tools/android/apis/thunderid-client',
          label: 'ThunderIDClient',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/android/apis/configuration',
          label: 'Configuration',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/android/apis/thunderid-state',
          label: 'ThunderIDState',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/android/apis/management',
          label: 'Management',
        },
        {
          type: 'category',
          label: 'Components',
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/sign-in',
              label: 'SignIn',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/sign-up',
              label: 'SignUp',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/sign-in-button',
              label: 'SignInButton',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/sign-out-button',
              label: 'SignOutButton',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/signed-in',
              label: 'SignedIn',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/signed-out',
              label: 'SignedOut',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/user-profile',
              label: 'UserProfile',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/change-credential',
              label: 'ChangeCredential',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/organization-unit-switcher',
              label: 'OrganizationUnitSwitcher',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/personal-agent-list',
              label: 'PersonalAgentList',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/personal-agent-details',
              label: 'PersonalAgentDetails',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/flow-variables-form',
              label: 'FlowVariablesForm',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/android/apis/components/shared-flow-list',
              label: 'SharedFlowList',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.androidSdkSidebar;
