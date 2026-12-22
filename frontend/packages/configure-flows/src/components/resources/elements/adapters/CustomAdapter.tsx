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

import {Box, Typography} from '@wso2/oxygen-ui';
import {PuzzleIcon} from '@wso2/oxygen-ui-icons-react';
import {type ReactElement} from 'react';
import {useTranslation} from 'react-i18next';
import type {Element as FlowElement} from '../../../../models/elements';

export interface CustomAdapterPropsInterface {
  resource: FlowElement;
}

function CustomAdapter({resource}: CustomAdapterPropsInterface): ReactElement {
  const {t} = useTranslation();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        minHeight: 64,
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
        borderRadius: 1,
        border: '1px dashed rgba(0, 0, 0, 0.2)',
        px: 1,
        py: 1.5,
        gap: 0.5,
      }}
    >
      <PuzzleIcon size={20} />
      <Typography variant="h5">{t('flows:core.placeholders.customComponent', 'Custom')}</Typography>
      <Typography variant="subtitle2" color="textSecondary" sx={{fontFamily: 'monospace', fontSize: '0.7rem'}}>
        {t('flows:core.placeholders.customComponent.identifier', 'Identifier: {{id}}', {id: resource.id})}
      </Typography>
    </Box>
  );
}

export default CustomAdapter;
