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

import {DocumentTitle} from '@thunderid/components';
import {OrganizationUnitPickerScreen} from '@thunderid/configure-organization-units';
import {Home} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

interface ConnectionOuPickerStepProps {
  title: string;
  value: string;
  onChange: (ouId: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

/**
 * Full-screen step shown before a connection wizard, for choosing the organization unit the connection belongs to.
 */
export default function ConnectionOuPickerStep({
  title,
  value,
  onChange,
  onBack,
  onContinue,
}: ConnectionOuPickerStepProps): JSX.Element {
  const {t} = useTranslation('connections');

  return (
    <>
      <DocumentTitle title={title} />
      <OrganizationUnitPickerScreen
        icon={<Home size={26} />}
        title={t('wizard.organizationUnit.title', 'Where should this connection belong?')}
        subtitle={t(
          'wizard.organizationUnit.subtitle',
          "Choose the organization unit that will own this connection. You can't change this once created.",
        )}
        value={value}
        onChange={onChange}
        onBack={onBack}
        onContinue={onContinue}
        backLabel={t('common:actions.back', 'Back')}
        continueLabel={t('common:actions.continue', 'Continue')}
      />
    </>
  );
}
