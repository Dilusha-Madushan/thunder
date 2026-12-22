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
import {Stack, TextField, InputAdornment, Tooltip, IconButton} from '@wso2/oxygen-ui';
import {Copy, Check} from '@wso2/oxygen-ui-icons-react';
import {useTranslation} from 'react-i18next';
import type {Group} from '../../../models/group';

interface QuickCopySectionProps {
  group: Group;
  copiedField: string | null;
  onCopyToClipboard: (text: string, fieldName: string) => Promise<void>;
}

export default function QuickCopySection({group, copiedField, onCopyToClipboard}: QuickCopySectionProps) {
  const {t} = useTranslation();

  return (
    <SettingsCard
      title={t('groups:edit.general.sections.quickCopy.title', 'Quick copy')}
      description={t(
        'groups:edit.general.sections.quickCopy.description',
        'Copy group identifiers for use in your application.',
      )}
    >
      <Stack spacing={3}>
        <TextField
          labelPlacement="top"
          label={t('groups:edit.general.sections.quickCopy.groupId', 'Group ID')}
          fullWidth
          id="group-id-input"
          value={group.id}
          sx={{'& input': {fontFamily: 'monospace', fontSize: '0.875rem'}}}
          slotProps={{
            input: {
              readOnly: true,
              endAdornment: (
                <InputAdornment position="end">
                  <Tooltip
                    title={
                      copiedField === 'group_id'
                        ? t('common:actions.copied')
                        : t('groups:edit.general.sections.quickCopy.copyGroupId')
                    }
                  >
                    <IconButton
                      aria-label={
                        copiedField === 'group_id'
                          ? t('common:actions.copied')
                          : t('groups:edit.general.sections.quickCopy.copyGroupId')
                      }
                      onClick={() => {
                        onCopyToClipboard(group.id, 'group_id').catch(() => null);
                      }}
                      edge="end"
                    >
                      {copiedField === 'group_id' ? <Check size={16} /> : <Copy size={16} />}
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
            },
          }}
        />
      </Stack>
    </SettingsCard>
  );
}
