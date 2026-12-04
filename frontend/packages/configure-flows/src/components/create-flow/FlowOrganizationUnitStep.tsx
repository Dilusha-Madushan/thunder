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

import {DocumentTitle, PageLoader} from '@thunderid/components';
import {OrganizationUnitPickerScreen} from '@thunderid/configure-organization-units';
import {Home} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

interface FlowOrganizationUnitStepProps {
  /** Whether the organization units are still loading, which shows a spinner instead of the picker. */
  isLoading: boolean;
  /** The selected organization unit id. */
  value: string;
  /** The project the flow is created in. The system organization unit and the project's own are offered. */
  projectId?: string;
  /** Call when the user picks a different organization unit. */
  onChange: (ouId: string) => void;
  /** Call when the back link is clicked. */
  onBack: () => void;
  /** Call when Continue is clicked. */
  onContinue: () => void;
}

/**
 * The full-screen step that asks which organization unit a new flow belongs to. It is shown only when the
 * deployment has more than one organization unit; a single-unit deployment uses that unit without asking. In a
 * project it is shown only when the project has organization units of its own.
 */
export default function FlowOrganizationUnitStep({
  isLoading,
  value,
  projectId = undefined,
  onChange,
  onBack,
  onContinue,
}: FlowOrganizationUnitStepProps): JSX.Element {
  const {t} = useTranslation();
  const pageTitle: string = t('flows:listing.addFlow', 'Create new flow');

  if (isLoading) {
    return (
      <>
        <DocumentTitle title={pageTitle} />
        <PageLoader />
      </>
    );
  }

  return (
    <>
      <DocumentTitle title={pageTitle} />
      <OrganizationUnitPickerScreen
        icon={<Home size={26} />}
        title={t('flows:create.organizationUnit.title', 'Where should this flow belong?')}
        subtitle={t(
          'flows:create.organizationUnit.subtitle',
          "Choose the organization unit that will own this flow. You can't change this once created.",
        )}
        value={value}
        projectId={projectId}
        onChange={onChange}
        onBack={onBack}
        onContinue={onContinue}
        backLabel={t('common:actions.back', 'Back')}
        continueLabel={t('common:actions.continue', 'Continue')}
      />
    </>
  );
}
