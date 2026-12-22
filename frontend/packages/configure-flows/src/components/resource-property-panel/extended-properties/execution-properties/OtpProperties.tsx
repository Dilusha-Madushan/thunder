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

import {Checkbox, FormControlLabel, FormHelperText, Stack, Typography} from '@wso2/oxygen-ui';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import DraftTextField from './DraftTextField';
import type {CommonResourcePropertiesPropsInterface} from './types';
import {clampToInteger} from './utils';
import VariableBinding from './VariableBinding';
import {BOOLEAN_VARIABLES, NUMBER_VARIABLES} from './variableBindingTypes';

function OtpProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('flows:core.executions.otp.description')}
      </Typography>

      <VariableBinding
        resource={resource}
        onChange={onChange}
        propertyKey="otpLength"
        accepts={NUMBER_VARIABLES}
        label={t('flows:core.executions.otp.otpLength.label')}
      >
        {({commit, label, value: stored}) => (
          <DraftTextField
            labelPlacement="top"
            label={label}
            helperText={t('flows:core.executions.otp.otpLength.hint')}
            id="otp-length"
            type="number"
            value={String((stored as number | string | undefined) ?? '')}
            onCommit={(value) => commit(Number(value))}
            normalize={(raw) => clampToInteger(raw, 4, 10)}
            placeholder={t('flows:core.executions.otp.otpLength.placeholder')}
            fullWidth
            size="small"
            slotProps={{htmlInput: {min: 4, max: 10}}}
          />
        )}
      </VariableBinding>

      <VariableBinding
        resource={resource}
        onChange={onChange}
        propertyKey="otpValidityPeriodSeconds"
        accepts={NUMBER_VARIABLES}
        label={t('flows:core.executions.otp.otpValidityPeriodSeconds.label')}
      >
        {({commit, label, value: stored}) => (
          <DraftTextField
            labelPlacement="top"
            label={label}
            helperText={t('flows:core.executions.otp.otpValidityPeriodSeconds.hint')}
            id="otp-validity"
            type="number"
            value={String((stored as number | string | undefined) ?? '')}
            onCommit={(value) => commit(Number(value))}
            normalize={(raw) => clampToInteger(raw, 30, 600)}
            placeholder={t('flows:core.executions.otp.otpValidityPeriodSeconds.placeholder')}
            fullWidth
            size="small"
            slotProps={{htmlInput: {min: 30, max: 600}}}
          />
        )}
      </VariableBinding>

      <div>
        <VariableBinding
          inline
          resource={resource}
          onChange={onChange}
          propertyKey="otpUseNumericOnly"
          accepts={BOOLEAN_VARIABLES}
          label={t('flows:core.executions.otp.otpUseNumericOnly.label')}
        >
          {({commit, label, value: stored}) => (
            <div>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={(stored ?? true) as boolean}
                    onChange={(e) => commit(e.target.checked)}
                    size="small"
                  />
                }
                label={label}
              />
              <FormHelperText>{t('flows:core.executions.otp.otpUseNumericOnly.hint')}</FormHelperText>
            </div>
          )}
        </VariableBinding>
      </div>

      <VariableBinding
        resource={resource}
        onChange={onChange}
        propertyKey="maxAttempts"
        accepts={NUMBER_VARIABLES}
        label={t('flows:core.executions.otp.maxAttempts.label')}
      >
        {({commit, label, value: stored}) => (
          <DraftTextField
            labelPlacement="top"
            label={label}
            helperText={t('flows:core.executions.otp.maxAttempts.hint')}
            id="otp-max-attempts"
            type="number"
            value={String((stored as number | string | undefined) ?? '')}
            onCommit={(value) => commit(Number(value))}
            normalize={(raw) => clampToInteger(raw, 1)}
            placeholder={t('flows:core.executions.otp.maxAttempts.placeholder')}
            fullWidth
            size="small"
            slotProps={{htmlInput: {min: 1}}}
          />
        )}
      </VariableBinding>
    </Stack>
  );
}

export default OtpProperties;
