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

import {DocumentTitle, ExternalLink} from '@thunderid/components';
import {useCapabilitiesContext} from '@thunderid/contexts';
import {useLogger} from '@thunderid/logger/react';
import {Button, PageContent, PageTitle} from '@wso2/oxygen-ui';
import {Plus} from '@wso2/oxygen-ui-icons-react';
import {useState, type JSX, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';
import UsersList from '../components/UsersList';
import useUserRoutes from '../hooks/useUserRoutes';

export interface UsersListPageProps {
  /** The page's title, "Users" otherwise, for a console whose users are of one kind, such as administrators. */
  title?: string;
  /** Shown above the list, such as what the users are for. */
  notice?: ReactNode;
}

export default function UsersListPage({title = undefined, notice = undefined}: UsersListPageProps = {}): JSX.Element {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const [isListEmpty, setIsListEmpty] = useState(false);
  const logger = useLogger('UsersListPage');
  const routes = useUserRoutes();
  const {can} = useCapabilitiesContext();

  // The create action. While the list is empty it moves from the page title into the empty notice.
  const addAction = can('user', 'create') ? (
    <Button
      variant="contained"
      startIcon={<Plus size={20} />}
      onClick={() => {
        (async () => {
          await navigate(routes.add());
        })().catch((error: unknown) => {
          logger.error('Failed to navigate to add user page', {error});
        });
      }}
    >
      {t('users:addUser')}
    </Button>
  ) : undefined;

  return (
    <PageContent>
      <DocumentTitle title={title ?? t('users:title', 'Users')} />
      {/* Header */}
      <PageTitle>
        <PageTitle.Header>{title ?? t('users:title')}</PageTitle.Header>
        <PageTitle.SubHeader>
          {t('users:subtitle')} <ExternalLink docKey="users" />
        </PageTitle.SubHeader>
        <PageTitle.Actions>{!isListEmpty && addAction}</PageTitle.Actions>
      </PageTitle>

      {notice}
      <UsersList emptyAction={addAction} onEmptyChange={setIsListEmpty} />
    </PageContent>
  );
}
