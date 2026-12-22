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
import {useMemo, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import DraftTextField from './DraftTextField';
import type {CommonResourcePropertiesPropsInterface} from './types';
import {clampToInteger} from './utils';
import VariableBinding from './VariableBinding';
import {BOOLEAN_VARIABLES, NUMBER_VARIABLES} from './variableBindingTypes';
import type {StepData} from '../../../../models/steps';

interface ConsentPropertyValues {
  timeout?: string;
  failOnDeny?: boolean;
  promptValidityPeriod?: boolean;
}

function ConsentProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  const properties = useMemo<ConsentPropertyValues>(() => {
    const stepData = resource?.data as StepData | undefined;
    return (stepData?.properties as ConsentPropertyValues | undefined) ?? {};
  }, [resource]);

  const currentTimeout = properties.timeout ?? '0';

  const failOnDenyChecked = !!properties.failOnDeny;

  const promptValidityPeriodChecked = !!properties.promptValidityPeriod;

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('flows:core.executions.consent.description')}
      </Typography>

      <VariableBinding
        resource={resource}
        onChange={onChange}
        propertyKey="timeout"
        accepts={NUMBER_VARIABLES}
        label={t('flows:core.executions.consent.timeout.label')}
      >
        {({commit, label}) => (
          <DraftTextField
            labelPlacement="top"
            label={label}
            helperText={t('flows:core.executions.consent.timeout.hint')}
            id="consent-timeout"
            value={currentTimeout}
            // The executor parses this property as a string, so it is stored as one.
            onCommit={commit}
            normalize={(raw) => clampToInteger(raw, 0)}
            placeholder={t('flows:core.executions.consent.timeout.placeholder')}
            fullWidth
            size="small"
            type="number"
            slotProps={{htmlInput: {min: 0}}}
          />
        )}
      </VariableBinding>

      <VariableBinding
        inline
        resource={resource}
        onChange={onChange}
        propertyKey="failOnDeny"
        accepts={BOOLEAN_VARIABLES}
        label={t('flows:core.executions.consent.failOnDeny.label')}
      >
        {({commit, label}) => (
          <div>
            <FormControlLabel
              control={<Checkbox checked={failOnDenyChecked} onChange={(e) => commit(e.target.checked)} size="small" />}
              label={label}
            />
            <FormHelperText>{t('flows:core.executions.consent.failOnDeny.hint')}</FormHelperText>
          </div>
        )}
      </VariableBinding>

      <VariableBinding
        inline
        resource={resource}
        onChange={onChange}
        propertyKey="promptValidityPeriod"
        accepts={BOOLEAN_VARIABLES}
        label={t(
          'flows:core.executions.consent.promptValidityPeriod.label',
          'Let the user choose the consent validity period',
        )}
      >
        {({commit, label}) => (
          <div>
            <FormControlLabel
              control={
                <Checkbox
                  checked={promptValidityPeriodChecked}
                  onChange={(e) => commit(e.target.checked)}
                  size="small"
                />
              }
              label={label}
            />
            <FormHelperText>
              {t(
                'flows:core.executions.consent.promptValidityPeriod.hint',
                'The user picks a period or types their own, up to the application or agent period.',
              )}
            </FormHelperText>
          </div>
        )}
      </VariableBinding>
    </Stack>
  );
}

export default ConsentProperties;
