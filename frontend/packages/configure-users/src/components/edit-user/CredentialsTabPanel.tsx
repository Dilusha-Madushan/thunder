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

import {CredentialResetSection, type CredentialResetField, type CredentialResetLinkOption} from '@thunderid/components';
import type {AccessStatus} from '@thunderid/types';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import useSendUserCredentialReset from '../../api/useSendUserCredentialReset';
import useUpdateUserCredentials from '../../api/useUpdateUserCredentials';
import useCredentialResetLink from '../../hooks/useCredentialResetLink';
import getUserErrorMessage from '../../utils/getUserErrorMessage';

interface CredentialsTabPanelProps {
  userId: string;
  credentialFields: CredentialResetField[];
  /**
   * Names of the credentials a reset link can reset: the text credentials of the user's type.
   */
  resetLinkFieldNames?: string[];
  /**
   * The user's effective access status. A suspended or expired user cannot be sent a reset link.
   */
  accessStatus?: AccessStatus;
}

export default function CredentialsTabPanel({
  userId,
  credentialFields,
  resetLinkFieldNames = [],
  accessStatus = undefined,
}: CredentialsTabPanelProps): JSX.Element | null {
  const {t} = useTranslation('users');
  const updateCredentials = useUpdateUserCredentials();
  const sendReset = useSendUserCredentialReset();
  const {handle, heldReason} = useCredentialResetLink(accessStatus);

  const getResetLink = (field: CredentialResetField): CredentialResetLinkOption | undefined => {
    if (!handle || !resetLinkFieldNames.includes(field.fieldName)) {
      return undefined;
    }

    return {
      onSend: () => sendReset.mutateAsync({userId, credential: field.fieldName, label: field.label, handle}),
      getErrorMessage: (error) =>
        getUserErrorMessage(error, t, 'credentialResetLink.error', 'Could not send the reset link. Please try again.'),
      heldReason,
    };
  };

  return (
    <CredentialResetSection
      fields={credentialFields}
      onReset={(field, newValue) =>
        updateCredentials.mutateAsync({userId, data: {credentials: {[field.fieldName]: newValue}}})
      }
      getErrorMessage={(error) =>
        getUserErrorMessage(error, t, 'updateCredentials.error', 'Failed to update credentials. Please try again.')
      }
      getResetLink={getResetLink}
    />
  );
}
