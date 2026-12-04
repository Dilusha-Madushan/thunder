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

import {AgentOnboardFlowPage} from '@thunderid/configure-agents';
import {AdministrationModes, useAdministrationOperation} from '@thunderid/contexts';
import {AgentCreate} from '@thunderid/react';
import {Dialog, DialogContent} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';
import useManageAgentRoutes from '../hooks/useManageAgentRoutes';

/**
 * Adds an agent in a dialog. Closing the dialog returns to the agents list.
 *
 * Where agent creation runs natively the SDK form posts to the agents API, then opens the agent.
 * Otherwise the configured agent onboarding flow runs in the dialog, and its provisioning node
 * creates the agent.
 */
export default function AgentCreateDialog(): JSX.Element {
  const {t} = useTranslation();
  const mode = useAdministrationOperation('agents', 'create');
  const navigate = useNavigate();
  const routes = useManageAgentRoutes();
  const cancel = (): void => {
    void navigate(routes.list());
  };
  const created = ({id}: {id: string}): void => {
    void navigate(routes.details(id), {replace: true});
  };

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={cancel}
      slotProps={{paper: {'aria-label': t('manage:create.agents', 'Add')}}}
    >
      <DialogContent>
        {mode === AdministrationModes.NATIVE ? (
          <AgentCreate onCancel={cancel} onCreated={created} />
        ) : (
          <AgentOnboardFlowPage embedded onClose={cancel} />
        )}
      </DialogContent>
    </Dialog>
  );
}
