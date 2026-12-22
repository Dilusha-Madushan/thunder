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

/**
 * Props for the {@link EditAdvancedSettings} component.
 *
 * @public
 */
export interface EditAdvancedSettingsProps {
  /**
   * Invoked when the delete button is clicked. The danger zone is hidden when it is not given.
   */
  onDeleteClick?: () => void;
}

/**
 * Advanced settings tab content for the agent type edit page.
 * Displays the Danger Zone section.
 *
 * @public
 */
export default function EditAdvancedSettings({onDeleteClick = undefined}: EditAdvancedSettingsProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Stack spacing={3}>
      {onDeleteClick && (
        <SettingsCard
          title={t('agentTypes:edit.general.dangerZone.title', 'Danger zone')}
          description={t('agentTypes:edit.general.dangerZone.description', 'Irreversible actions for this agent type.')}
        >
          <Typography variant="h6" gutterBottom color="error">
            {t('agentTypes:edit.general.dangerZone.deleteAgentType', 'Delete agent type')}
          </Typography>
          <Typography variant="body2" sx={{color: 'text.secondary', mb: 3}}>
            {t(
              'agentTypes:edit.general.dangerZone.deleteAgentTypeDescription',
              'Permanently delete this agent type and all associated schema definitions. You can delete it only when no agent is of this type and no application, agent, or flow lists it in its allowed agent types. This action cannot be undone.',
            )}
          </Typography>
          <Button variant="contained" color="error" onClick={onDeleteClick}>
            {t('common:actions.delete', 'Delete')}
          </Button>
        </SettingsCard>
      )}
    </Stack>
  );
}
