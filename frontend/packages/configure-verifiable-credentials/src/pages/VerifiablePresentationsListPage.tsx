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
import {useProjectScope} from '@thunderid/configure-projects';
import {useCapabilitiesContext} from '@thunderid/contexts';
import {useLogger} from '@thunderid/logger/react';
import {Box, PageContent, PageTitle, Stack, Button} from '@wso2/oxygen-ui';
import {Plus} from '@wso2/oxygen-ui-icons-react';
import {useState, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';
import VerifiablePresentationsList, {
  type VerifiablePresentationsListProps,
} from '../components/VerifiablePresentationsList';
import useVerifiableCredentialRoutes from '../hooks/useVerifiableCredentialRoutes';

export interface VerifiablePresentationsListPageProps extends VerifiablePresentationsListProps {
  /**
   * Whether a presentation definition is created in a project only. When set, a definition can be created
   * inside a selected project and not outside one.
   */
  createInProjectsOnly?: boolean;
}

export default function VerifiablePresentationsListPage({
  showWalletQr = false,
  createInProjectsOnly = false,
}: VerifiablePresentationsListPageProps): JSX.Element {
  const navigate = useNavigate();
  const {projectId} = useProjectScope();
  const canCreate = !createInProjectsOnly || Boolean(projectId);
  const {t} = useTranslation();
  const [isListEmpty, setIsListEmpty] = useState(false);
  const logger = useLogger('VerifiablePresentationsListPage');
  const routes = useVerifiableCredentialRoutes();
  const {can} = useCapabilitiesContext();

  // The create action. While the list is empty it moves from the page title into the empty notice.
  const addAction = (
    <Button
      data-testid="vp-add-button"
      variant="contained"
      startIcon={<Plus size={18} />}
      onClick={() => {
        (async () => {
          await navigate(routes.verifiablePresentations.create());
        })().catch((error: unknown) => {
          logger.error('Failed to navigate to create page', {error});
        });
      }}
    >
      {t('verifiable-presentations:listing.add')}
    </Button>
  );

  return (
    <PageContent>
      <DocumentTitle title={t('verifiable-presentations:listing.title', 'Verification profiles')} />
      <PageTitle>
        <PageTitle.Header>
          {t('verifiable-presentations:listing.title')}{' '}
          {/* The name the specification uses, for readers who know it. */}
          <Box component="span" sx={{color: 'text.secondary', fontWeight: 400}}>
            ({t('verifiable-presentations:listing.specTerm', 'Presentation definitions')})
          </Box>
        </PageTitle.Header>
        <PageTitle.SubHeader>
          {t('verifiable-presentations:listing.subtitle')}{' '}
          <ExternalLink docKey="verifiableCredentials.presentations" confirmBeforeNavigate={false} />
        </PageTitle.SubHeader>
        {canCreate && can('vc', 'create') && (
          <PageTitle.Actions>
            <Stack direction="row" spacing={2}>
              {!isListEmpty && addAction}
            </Stack>
          </PageTitle.Actions>
        )}
      </PageTitle>

      <VerifiablePresentationsList showWalletQr={showWalletQr} emptyAction={addAction} onEmptyChange={setIsListEmpty} />
    </PageContent>
  );
}
