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
import type {User} from '@thunderid/types';
import {Stack, TextField, InputAdornment, Tooltip, IconButton} from '@wso2/oxygen-ui';
import {Copy, Check} from '@wso2/oxygen-ui-icons-react';
import {useTranslation} from 'react-i18next';

interface QuickCopySectionProps {
  user: User;
  copiedField: string | null;
  onCopyToClipboard: (text: string, fieldName: string) => Promise<void>;
}

export default function QuickCopySection({user, copiedField, onCopyToClipboard}: QuickCopySectionProps) {
  const {t} = useTranslation();

  return (
    <SettingsCard
      title={t('users:manageUser.sections.quickCopy.title', 'Quick copy')}
      description={t(
        'users:manageUser.sections.quickCopy.description',
        'Copy user identifiers for use in your application.',
      )}
    >
      <Stack spacing={3}>
        <TextField
          labelPlacement="top"
          label={t('users:manageUser.sections.quickCopy.userId', 'User ID')}
          fullWidth
          id="user-id-input"
          value={user.id}
          sx={{'& input': {fontFamily: 'monospace', fontSize: '0.875rem'}}}
          slotProps={{
            input: {
              readOnly: true,
              endAdornment: (
                <InputAdornment position="end">
                  <Tooltip
                    title={
                      copiedField === 'userId'
                        ? t('common:actions.copied', 'Copied')
                        : t('users:manageUser.sections.quickCopy.copyUserId', 'Copy user ID')
                    }
                  >
                    <IconButton
                      aria-label={
                        copiedField === 'userId'
                          ? t('common:actions.copied', 'Copied')
                          : t('users:manageUser.sections.quickCopy.copyUserId', 'Copy user ID')
                      }
                      onClick={() => {
                        onCopyToClipboard(user.id, 'userId').catch(() => null);
                      }}
                      edge="end"
                    >
                      {copiedField === 'userId' ? <Check size={16} /> : <Copy size={16} />}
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
