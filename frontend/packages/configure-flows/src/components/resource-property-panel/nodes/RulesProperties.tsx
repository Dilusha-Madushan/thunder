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

import {Stack, Typography} from '@wso2/oxygen-ui';
import type {ReactElement} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Rules properties component.
 *
 * @param props - Props injected to the component.
 * @returns Rules properties component.
 */
function RulesProperties(): ReactElement {
  const {t} = useTranslation();

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2">{t('flows:core.rulesProperties.description')}</Typography>
    </Stack>
  );
}

export default RulesProperties;
