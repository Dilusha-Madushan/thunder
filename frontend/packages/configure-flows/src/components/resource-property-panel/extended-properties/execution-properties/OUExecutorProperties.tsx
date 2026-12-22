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
import {useMemo, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import CheckboxWithHint from './CheckboxWithHint';
import DraftTextField from './DraftTextField';
import type {CommonResourcePropertiesPropsInterface} from './types';
import type {StepData} from '../../../../models/steps';

function OUExecutorProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  const properties = useMemo(() => {
    const stepData = resource?.data as StepData | undefined;
    return stepData?.properties ?? {};
  }, [resource]);

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('flows:core.executions.ouExecutor.description')}
      </Typography>

      <DraftTextField
        labelPlacement="top"
        label={t('flows:core.executions.ouExecutor.parentOuId.label')}
        helperText={t('flows:core.executions.ouExecutor.parentOuId.hint')}
        id="parent-ou-id"
        value={(properties['parentOuId'] as string) || ''}
        onCommit={(value) => onChange('data.properties.parentOuId', value, resource)}
        placeholder={t('flows:core.executions.ouExecutor.parentOuId.placeholder')}
        fullWidth
        size="small"
      />

      <CheckboxWithHint
        checked={properties['generateOuHandle'] === true}
        label={t('flows:core.executions.ouExecutor.generateOuHandle.label')}
        hint={t('flows:core.executions.ouExecutor.generateOuHandle.hint')}
        onChange={(checked) => onChange('data.properties.generateOuHandle', checked, resource)}
      />
    </Stack>
  );
}

export default OUExecutorProperties;
