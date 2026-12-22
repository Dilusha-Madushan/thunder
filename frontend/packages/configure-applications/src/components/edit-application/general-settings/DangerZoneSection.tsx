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
import {Typography, Button} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Props for the {@link DangerZoneSection} component.
 */
interface DangerZoneSectionProps {
  /**
   * Callback function to open the delete application confirmation dialog
   */
  onDeleteClick: () => void;
}

/**
 * Section component displaying the danger zone with destructive actions.
 *
 * Displays a delete application button. This action is irreversible.
 *
 * @param props - Component props
 * @returns Danger zone UI within a SettingsCard
 */
export default function DangerZoneSection({onDeleteClick}: DangerZoneSectionProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <SettingsCard
      title={t('applications:edit.general.sections.dangerZone.title', 'Danger zone')}
      description={t(
        'applications:edit.general.sections.dangerZone.description',
        'Actions in this section are irreversible. Proceed with caution.',
      )}
    >
      <Typography variant="h6" gutterBottom color="error">
        {t('applications:edit.general.sections.dangerZone.deleteApplication.title', 'Delete application')}
      </Typography>
      <Typography variant="body2" sx={{color: 'text.secondary', mb: 3}}>
        {t(
          'applications:edit.general.sections.dangerZone.deleteApplication.description',
          'Permanently delete this application and all associated data. This action cannot be undone.',
        )}
      </Typography>
      <Button data-testid="delete-application-button" variant="contained" color="error" onClick={onDeleteClick}>
        {t('applications:edit.general.sections.dangerZone.deleteApplication.button', 'Delete application')}
      </Button>
    </SettingsCard>
  );
}
