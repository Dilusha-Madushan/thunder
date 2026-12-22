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
import {Stack, Button, PageContent, PageTitle} from '@wso2/oxygen-ui';
import {Plus} from '@wso2/oxygen-ui-icons-react';
import {useState, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';
import GroupsList from '../components/GroupsList';
import useGroupRoutes from '../hooks/useGroupRoutes';

export default function GroupsListPage(): JSX.Element {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const [isListEmpty, setIsListEmpty] = useState(false);
  const logger = useLogger('GroupsListPage');
  const routes = useGroupRoutes();
  const {can} = useCapabilitiesContext();

  // The create action. While the list is empty it moves from the page title into the empty notice.
  const addAction = can('group', 'create') ? (
    <Button
      variant="contained"
      startIcon={<Plus size={18} />}
      onClick={() => {
        (async () => {
          await navigate(routes.groups.create());
        })().catch((error: unknown) => {
          logger.error('Failed to navigate to create group page', {error});
        });
      }}
    >
      {t('groups:listing.addGroup')}
    </Button>
  ) : undefined;

  return (
    <PageContent>
      <DocumentTitle title={t('groups:listing.title', 'Groups')} />
      <PageTitle>
        <PageTitle.Header>{t('groups:listing.title')}</PageTitle.Header>
        <PageTitle.SubHeader>
          {t('groups:listing.subtitle')} <ExternalLink docKey="groups" confirmBeforeNavigate={false} />
        </PageTitle.SubHeader>
        <PageTitle.Actions>
          <Stack direction="row" spacing={2}>
            {!isListEmpty && addAction}
          </Stack>
        </PageTitle.Actions>
      </PageTitle>

      <GroupsList emptyAction={addAction} onEmptyChange={setIsListEmpty} />
    </PageContent>
  );
}
