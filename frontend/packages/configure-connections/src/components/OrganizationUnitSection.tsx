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

import {CopyableField, SettingsCard} from '@thunderid/components';
import {useGetOrganizationUnit} from '@thunderid/configure-organization-units';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

interface OrganizationUnitSectionProps {
  ouId: string;
}

/**
 * The organization unit a connection belongs to, with its handle and id each copyable. The handle is left out until it
 * is known.
 */
export default function OrganizationUnitSection({ouId}: OrganizationUnitSectionProps): JSX.Element {
  const {t} = useTranslation('connections');
  const {data: organizationUnit} = useGetOrganizationUnit(ouId);

  return (
    <SettingsCard
      title={t('detail.organizationUnit.title', 'Organization unit')}
      description={t('detail.organizationUnit.description', 'The organization unit this connection belongs to.')}
    >
      {organizationUnit?.handle && (
        <CopyableField
          label={t('detail.organizationUnit.handleLabel', 'Handle')}
          value={organizationUnit.handle}
          copyLabel={t('detail.organizationUnit.copyHandle', 'Copy handle')}
        />
      )}
      <CopyableField
        label={t('detail.organizationUnit.idLabel', 'ID')}
        value={ouId}
        copyLabel={t('detail.organizationUnit.copyId', 'Copy organization unit ID')}
      />
    </SettingsCard>
  );
}
