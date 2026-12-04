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

import {Box, Stack, Typography} from '@wso2/oxygen-ui';
import {Lock} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

export interface AssignmentsOffNoteProps {
  /**
   * `section` when the rule covers every organization unit a section reaches, `unit` for one named unit.
   */
  scope: 'section' | 'unit';
}

/**
 * Says that a role's policy turns assignments off where it shows. The console only keeps such a rule,
 * so the note is read-only.
 */
export default function AssignmentsOffNote({scope}: AssignmentsOffNoteProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Stack direction="row" spacing={0.75} sx={{alignItems: 'flex-start', color: 'text.secondary'}}>
      <Box component="span" sx={{display: 'inline-flex', flexShrink: 0, mt: 0.25}}>
        <Lock size={14} aria-hidden />
      </Box>
      <Typography variant="caption">
        {scope === 'section'
          ? t('resourceSharing:assignmentsOff.section', 'Assignments are turned off for these organization units.')
          : t('resourceSharing:assignmentsOff.unit', 'Assignments are turned off for this organization unit.')}
      </Typography>
    </Stack>
  );
}
