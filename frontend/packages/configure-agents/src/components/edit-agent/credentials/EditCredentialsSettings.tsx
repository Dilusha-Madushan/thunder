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

import {CredentialResetSection, type CredentialResetField} from '@thunderid/components';
import {getErrorMessage} from '@thunderid/utils';
import {Stack} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import CertificateSection from './CertificateSection';
import ClientIdSection from './ClientIdSection';
import ClientSecretSection from './ClientSecretSection';
import useUpdateAgentCredentials from '../../../api/useUpdateAgentCredentials';
import {PERSONAL_AGENT_KIND, type Agent, type OAuthAgentConfig} from '../../../models/agent';

interface EditCredentialsSettingsProps {
  agent: Agent;
  editedAgent: Partial<Agent>;
  oauth2Config?: OAuthAgentConfig;
  onFieldChange: (field: keyof Agent, value: unknown) => void;
  /** The credentials the agent type declares, such as a password. None, or a personal agent, shows no reset. */
  credentialFields?: CredentialResetField[];
  /**
   * Whether the agent can't be edited here
   */
  readOnly?: boolean;
}

export default function EditCredentialsSettings({
  agent,
  editedAgent,
  oauth2Config = undefined,
  onFieldChange,
  credentialFields = [],
  readOnly = false,
}: EditCredentialsSettingsProps): JSX.Element {
  const {t} = useTranslation();
  const updateCredentials = useUpdateAgentCredentials();

  const handleOAuth2ConfigChange = (updates: Partial<OAuthAgentConfig>) => {
    const currentInboundAuth = editedAgent.inboundAuthConfig ?? agent.inboundAuthConfig ?? [];
    const updatedInboundAuth = currentInboundAuth.map((auth) =>
      auth.type === 'oauth2' ? {...auth, config: {...auth.config, ...updates} as OAuthAgentConfig} : auth,
    );
    onFieldChange('inboundAuthConfig', updatedInboundAuth);
  };

  // An encrypted ID token is encrypted to this certificate, so removing it while such a format is
  // selected would produce an invalid config. Used to block that removal. Agents have no UserInfo.
  const idTokenResponseType = oauth2Config?.token?.idToken?.responseType;
  const encryptionDependsOnCert = idTokenResponseType === 'JWE' || idTokenResponseType === 'NESTED_JWT';

  // The server refuses an administrator's secret regeneration (AGT-1059) and credential reset (AGT-1069) for a
  // personal agent, whose credentials its owner manages, so neither is offered for one.
  const isPersonalAgent = agent.kind === PERSONAL_AGENT_KIND;

  return (
    <Stack spacing={3}>
      {oauth2Config && (
        <>
          <ClientIdSection oauth2Config={oauth2Config} />
          {!isPersonalAgent && (
            <ClientSecretSection agentId={agent.id} oauth2Config={oauth2Config} disabled={readOnly} />
          )}
          <CertificateSection
            certificate={oauth2Config.certificate}
            onCertificateChange={(cert) => handleOAuth2ConfigChange({certificate: cert})}
            required={oauth2Config.tokenEndpointAuthMethod === 'private_key_jwt'}
            encryptionDependsOnCert={encryptionDependsOnCert}
            disabled={readOnly}
          />
        </>
      )}
      {!isPersonalAgent && (
        <CredentialResetSection
          fields={credentialFields}
          disabled={readOnly}
          onReset={(field, newValue) =>
            updateCredentials.mutateAsync({agentId: agent.id, data: {credentials: {[field.fieldName]: newValue}}})
          }
          getErrorMessage={(error) =>
            getErrorMessage(
              error,
              // Resolves an error through the `agents` catalog, as the secret regeneration dialog does.
              (key, options) => t(key.includes(':') ? key : `agents:${key}`, options),
              'updateCredentials.error',
              'Failed to update credentials. Please try again.',
            )
          }
        />
      )}
    </Stack>
  );
}
