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

import {UserDetails, type AdministrationMode} from '@thunderid/react';
import {Button, Stack} from '@wso2/oxygen-ui';
import {ChevronLeft} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {Link, useNavigate, useParams} from 'react-router';
import useManageUserRoutes from '../hooks/useManageUserRoutes';

export interface UserDetailsPageProps {
  /**
   * How a delete runs. `flow`, the default, runs the administration flow the server configures for it, so
   * grants are revoked and sessions end first; with none configured, the API is called directly.
   */
  administrationMode?: AdministrationMode;
  deletable?: boolean;
  editable?: boolean;
  /**
   * Whether admins may suspend, unsuspend and unlock the user. Each action is offered only when the
   * server configures its administration flow, and reading that needs permission to read the server
   * configuration.
   */
  lifecycleActions?: boolean;
}

/**
 * Shows the user named by the `id` route parameter. Deleting the user returns to the users list.
 */
export default function UserDetailsPage({
  administrationMode = 'flow',
  deletable = false,
  editable = false,
  lifecycleActions = false,
}: UserDetailsPageProps): JSX.Element {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const routes = useManageUserRoutes();
  const {id = ''} = useParams();

  return (
    <Stack spacing={2}>
      <Button
        component={Link}
        to={routes.list()}
        variant="text"
        startIcon={<ChevronLeft size={16} />}
        sx={{alignSelf: 'flex-start'}}
      >
        {t('manage:actions.back', 'Back')}
      </Button>
      <UserDetails
        userId={id}
        administrationMode={administrationMode}
        deletable={deletable}
        editable={editable}
        lifecycleActions={lifecycleActions}
        onDeleted={() => {
          void navigate(routes.list(), {replace: true});
        }}
      />
    </Stack>
  );
}
