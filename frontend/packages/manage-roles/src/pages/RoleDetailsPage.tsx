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

import {RoleAssignments, RolePermissions, type AdministrationMode} from '@thunderid/react';
import {Button, Stack, Typography} from '@wso2/oxygen-ui';
import {ChevronLeft} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {Link, useParams} from 'react-router';
import useGetRole from '../api/useGetRole';
import useManageRoleRoutes from '../hooks/useManageRoleRoutes';

export interface RoleDetailsPageProps {
  /**
   * How an assignment is taken away. `flow`, the default, runs the administration flow the server configures for it, so
   * grants are revoked and sessions end first; with none configured, the API is called directly.
   */
  administrationMode?: AdministrationMode;
  /**
   * Whether admins may assign the role and take it away.
   */
  editable?: boolean;
}

/**
 * Shows the role named by the `id` route parameter, with its permissions and who holds it.
 */
export default function RoleDetailsPage({
  administrationMode = 'flow',
  editable = false,
}: RoleDetailsPageProps): JSX.Element {
  const {t} = useTranslation();
  const routes = useManageRoleRoutes();
  const {id = ''} = useParams();
  const {data: role} = useGetRole(id);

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
      <Stack spacing={1}>
        <Typography variant="h4" component="h1">
          {role?.name ?? ''}
        </Typography>
        {role?.description && <Typography color="text.secondary">{role.description}</Typography>}
        <RolePermissions roleId={id} />
        {/* Assigning waits for the role, so the candidates are only ever listed from its organization unit. */}
        <RoleAssignments
          roleId={id}
          ouId={role?.ouId}
          editable={editable && role !== undefined}
          administrationMode={administrationMode}
        />
      </Stack>
    </Stack>
  );
}
