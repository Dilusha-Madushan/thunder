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
import {useState, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';
import AgentTypesList from '../components/AgentTypesList';
import useAgentTypeRoutes from '../hooks/useAgentTypeRoutes';

/**
 * Lists every agent type, with an action to create one.
 *
 * @public
 */
export default function AgentTypesListPage(): JSX.Element {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const [isListEmpty, setIsListEmpty] = useState(false);
  const logger = useLogger('AgentTypesListPage');
  const routes = useAgentTypeRoutes();
  const {can} = useCapabilitiesContext();

  // The create action. While the list is empty it moves from the page title into the empty notice.
  const addAction = can('agenttype', 'create') ? (
    <Button
      variant="contained"
      startIcon={<Plus size={18} />}
      onClick={() => {
        (async () => {
          await navigate(routes.create());
        })().catch((error: unknown) => {
          logger.error('Failed to navigate to create agent type page', {error});
        });
      }}
    >
      {t('agentTypes:createAgentType', 'Create agent type')}
    </Button>
  ) : undefined;

  return (
    <PageContent>
      <DocumentTitle title={t('agentTypes:title', 'Agent types')} />
      <PageTitle>
        <PageTitle.Header>{t('agentTypes:title', 'Agent types')}</PageTitle.Header>
        <PageTitle.SubHeader>
          {t('agentTypes:subtitle', 'Define and manage agent types with custom schemas')}{' '}
          <ExternalLink docKey="agentTypes" />
        </PageTitle.SubHeader>
        <PageTitle.Actions>{!isListEmpty && addAction}</PageTitle.Actions>
      </PageTitle>

      <AgentTypesList emptyAction={addAction} onEmptyChange={setIsListEmpty} />
    </PageContent>
  );
}
