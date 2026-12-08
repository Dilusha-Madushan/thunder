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

import {UsersListPage} from '@thunderid/configure-users';
import {useProjectScope} from '@thunderid/contexts';
import {Alert} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * The Control Plane's users: the administrators who sign in to this console. The users of the
 * gateways it deploys to are managed in each gateway. Inside a project, the page lists the project's
 * users instead.
 */
export default function AdministratorsListPage(): JSX.Element {
  const {t} = useTranslation('users');
  const {projectId} = useProjectScope();
  if (projectId) {
    return <UsersListPage />;
  }
  return (
    <UsersListPage
      title={t('administratorsTitle', 'Administrators')}
      notice={
        <Alert severity="info" sx={{mb: 3}} data-testid="administrators-notice">
          {t(
            'administratorsNotice',
            "Administrators sign in to this console to manage the configuration and deploy it. The users of a project are listed in that project, and a deploy of the project carries them to its gateways. Users added in a gateway's admin portal are managed there.",
          )}
        </Alert>
      }
    />
  );
}
