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
  browserSdkSidebar: [
    {
      type: 'doc',
      id: 'sdks-and-tools/browser/overview',
    },
    {
      type: 'category',
      label: 'APIs',
      collapsed: false,
      className: 'sidebar-section-icon-apis',
      items: [
        {
          type: 'doc',
          id: 'sdks-and-tools/browser/apis/thunderid-browser-client',
          label: 'ThunderIDBrowserClient',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/browser/apis/configuration',
          label: 'Configuration',
        },
        {
          type: 'doc',
          id: 'sdks-and-tools/browser/apis/hooks',
          label: 'Event Hooks',
        },
        {
          type: 'category',
          label: 'Utilities',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/update-me-credentials',
              label: 'updateMeCredentials()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/evaluate-password-policy',
              label: 'evaluatePasswordPolicy()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/evaluate-change-password-form',
              label: 'evaluateChangePasswordForm()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/resolve-change-credential-policy',
              label: 'resolveChangeCredentialPolicy()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/supports-credential',
              label: 'supportsCredential()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/map-credential-update-error',
              label: 'mapCredentialUpdateError()',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/credential-constants',
              label: 'CredentialConstants',
            },
            {
              type: 'doc',
              id: 'sdks-and-tools/browser/apis/utilities/create-http-client-fetcher',
              label: 'createHttpClientFetcher()',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebar.browserSdkSidebar;
