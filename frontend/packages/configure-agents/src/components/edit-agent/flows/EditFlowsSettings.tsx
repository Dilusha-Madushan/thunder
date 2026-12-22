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

import {
  type Application,
  AuthenticationFlowSection,
  CibaFlowSection,
  DeviceGrantFlowSection,
  SettingsLockNotice,
  RegistrationFlowSection,
  hasUserAccess,
} from '@thunderid/configure-applications';
import {Stack} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import type {Agent, OAuthAgentConfig} from '../../../models/agent';
import {hasDelegationGrant} from '../../../utils/isDelegatedAgent';

interface EditFlowsSettingsProps {
  agent: Agent;
  editedAgent: Partial<Agent>;
  oauth2Config?: OAuthAgentConfig;
  onFieldChange: (field: keyof Agent, value: unknown) => void;
  deviceGrantFlowQueryError?: Error | null;
  onRetryDeviceGrantFlowQuery?: () => void;
  readOnly?: boolean;
}

export default function EditFlowsSettings({
  agent,
  editedAgent,
  oauth2Config = undefined,
  onFieldChange,
  deviceGrantFlowQueryError = undefined,
  onRetryDeviceGrantFlowQuery = undefined,
  readOnly = false,
}: EditFlowsSettingsProps): JSX.Element {
  const {t} = useTranslation();
  // Authorization code, CIBA, and Device Code use this agent's sign-in flows. Token exchange and
  // JWT bearer redeem an existing token or assertion, so they never run a sign-in flow.
  const isUnlocked = hasUserAccess(oauth2Config?.grantTypes);
  const isDelegated = hasDelegationGrant(oauth2Config?.grantTypes);

  // Agents share the inbound-client shape with applications (auth_flow_id, registration flow
  // config), so the same components are reused with an entity-label override. Every input is
  // disabled when the flows do not apply.
  const appLikeAgent = agent as unknown as Application;
  const flowsReadOnly = readOnly || !isUnlocked;
  const appLikeEditedAgent = editedAgent as unknown as Partial<Application>;
  const appHandleFieldChange = onFieldChange as unknown as (field: keyof Application, value: unknown) => void;

  return (
    <Stack spacing={3}>
      <SettingsLockNotice
        isUnlocked={isUnlocked}
        message={
          isDelegated
            ? t(
                'agents:edit.flows.signInGrantLock.message',
                'Sign-in flows apply only when this agent signs users in with the authorization code or CIBA grant type.',
              )
            : t(
                'agents:edit.flows.delegationLock.message',
                'These settings are frozen for this agent. Turn on Delegated mode in the Advanced tab to unlock and start using them.',
              )
        }
      >
        <Stack spacing={3}>
          <AuthenticationFlowSection
            application={appLikeAgent}
            readOnly={flowsReadOnly}
            editedApp={appLikeEditedAgent}
            onFieldChange={appHandleFieldChange}
            entityLabel="agent"
          />
          <RegistrationFlowSection
            application={appLikeAgent}
            readOnly={flowsReadOnly}
            editedApp={appLikeEditedAgent}
            onFieldChange={appHandleFieldChange}
            entityLabel="agent"
          />
          <DeviceGrantFlowSection
            application={appLikeAgent}
            readOnly={flowsReadOnly}
            editedApp={appLikeEditedAgent}
            onFieldChange={appHandleFieldChange}
            entityLabel="agent"
            deviceGrantFlowQueryError={deviceGrantFlowQueryError}
            onRetryDeviceGrantFlowQuery={onRetryDeviceGrantFlowQuery}
          />
          <CibaFlowSection
            application={appLikeAgent}
            readOnly={flowsReadOnly}
            editedApp={appLikeEditedAgent}
            onFieldChange={appHandleFieldChange}
            entityLabel="agent"
          />
        </Stack>
      </SettingsLockNotice>
    </Stack>
  );
}
