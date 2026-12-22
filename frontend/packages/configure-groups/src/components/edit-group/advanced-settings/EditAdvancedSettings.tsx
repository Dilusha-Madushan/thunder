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
import {Stack, Typography, Button} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

interface EditAdvancedSettingsProps {
  onDeleteClick?: () => void;
}

/**
 * Advanced settings tab content for the Group edit page.
 * Displays the Danger Zone section.
 */
export default function EditAdvancedSettings({onDeleteClick = undefined}: EditAdvancedSettingsProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Stack spacing={3}>
      {onDeleteClick && (
        <SettingsCard
          title={t('groups:edit.general.sections.dangerZone.title')}
          description={t('groups:edit.general.sections.dangerZone.description')}
        >
          <Typography variant="h6" gutterBottom color="error">
            {t('groups:edit.general.sections.dangerZone.deleteGroup')}
          </Typography>
          <Typography variant="body2" sx={{color: 'text.secondary', mb: 3}}>
            {t('groups:edit.general.sections.dangerZone.deleteGroupDescription')}
          </Typography>
          <Button variant="contained" color="error" onClick={onDeleteClick}>
            {t('common:actions.delete')}
          </Button>
        </SettingsCard>
      )}
    </Stack>
  );
}
