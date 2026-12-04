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

import {SettingsCard} from '@thunderid/components';
import {CopyableField} from '@thunderid/configure-applications';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import type {OAuthAgentConfig} from '../../../models/agent';

interface ClientIdSectionProps {
  oauth2Config?: OAuthAgentConfig;
}

export default function ClientIdSection({oauth2Config = undefined}: ClientIdSectionProps): JSX.Element | null {
  const {t} = useTranslation();

  if (!oauth2Config?.clientId) return null;

  const clientIdLabel = t('agents:edit.credentials.sections.identifier.clientIdLabel', 'Client ID');
  const copyLabel = t('common:actions.copy');

  return (
    <SettingsCard
      title={t('agents:edit.credentials.sections.identifier.title', 'Identifier')}
      description={t(
        'agents:edit.credentials.sections.identifier.description',
        'Unique identifier used to reference this agent.',
      )}
    >
      <CopyableField
        id="agent-credentials-client-id"
        label={clientIdLabel}
        value={oauth2Config.clientId}
        copyAriaLabel={`${copyLabel} ${clientIdLabel}`}
        hint={t(
          'agents:edit.credentials.sections.identifier.clientIdHint',
          'The public OAuth2 client identifier this agent uses to authenticate as a client.',
        )}
      />
    </SettingsCard>
  );
}
