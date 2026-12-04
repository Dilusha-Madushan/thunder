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

import {FormLabel, MenuItem, Select, Stack, Typography} from '@wso2/oxygen-ui';
import {useMemo, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {PASSKEY_MODES, PASSKEY_MODES_WITH_RELYING_PARTY} from './constants';
import DraftTextField from './DraftTextField';
import type {CommonResourcePropertiesPropsInterface} from './types';
import VariableBinding from './VariableBinding';
import {TEXT_VARIABLES} from './variableBindingTypes';
import type {StepData} from '../../../../models/steps';

function PasskeyProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  const currentMode = useMemo(() => {
    const stepData = resource?.data as StepData | undefined;
    return (stepData?.action?.executor as {mode?: string})?.mode ?? '';
  }, [resource]);

  const currentRelyingPartyId = useMemo(() => {
    const stepData = resource?.data as StepData | undefined;
    return (stepData?.properties as {relyingPartyId?: string})?.relyingPartyId ?? '';
  }, [resource]);

  const currentRelyingPartyName = useMemo(() => {
    const stepData = resource?.data as StepData | undefined;
    return (stepData?.properties as {relyingPartyName?: string})?.relyingPartyName ?? '';
  }, [resource]);

  const showRelyingPartyConfig = PASSKEY_MODES_WITH_RELYING_PARTY.includes(
    currentMode as (typeof PASSKEY_MODES_WITH_RELYING_PARTY)[number],
  );

  const handlePasskeyModeChange = (selectedMode: string): void => {
    const modeConfig = PASSKEY_MODES.find((mode) => mode.value === selectedMode);

    const updatedData = {
      ...((resource?.data as StepData) ?? {}),
      action: {
        ...((resource?.data as StepData)?.action ?? {}),
        executor: {
          ...((resource?.data as StepData)?.action?.executor ?? {}),
          mode: selectedMode,
        },
      },
      display: {
        ...((resource?.data as StepData)?.['display'] ?? {}),
        label: modeConfig?.displayLabel ?? 'Passkey',
      },
    };

    onChange('data', updatedData, resource);
  };

  return (
    <Stack gap={2}>
      <Typography variant="body2" color="text.secondary">
        {t('flows:core.executions.passkey.description')}
      </Typography>

      <div>
        <FormLabel htmlFor="passkey-mode-select">{t('flows:core.executions.passkey.mode.label')}</FormLabel>
        <Select
          id="passkey-mode-select"
          value={currentMode}
          onChange={(e) => handlePasskeyModeChange(e.target.value)}
          displayEmpty
          fullWidth
        >
          <MenuItem value="" disabled>
            {t('flows:core.executions.passkey.mode.placeholder')}
          </MenuItem>
          {PASSKEY_MODES.map((mode) => (
            <MenuItem key={mode.value} value={mode.value}>
              {t(mode.translationKey)}
            </MenuItem>
          ))}
        </Select>
      </div>

      {showRelyingPartyConfig && (
        <>
          <VariableBinding
            resource={resource}
            onChange={onChange}
            propertyKey="relyingPartyId"
            accepts={TEXT_VARIABLES}
            label={t('flows:core.executions.passkey.relyingPartyId.label')}
          >
            {({commit, label}) => (
              <DraftTextField
                labelPlacement="top"
                label={label}
                helperText={t('flows:core.executions.passkey.relyingPartyId.hint')}
                id="relying-party-id"
                value={currentRelyingPartyId}
                onCommit={commit}
                placeholder={t('flows:core.executions.passkey.relyingPartyId.placeholder')}
                fullWidth
                size="small"
              />
            )}
          </VariableBinding>

          <VariableBinding
            resource={resource}
            onChange={onChange}
            propertyKey="relyingPartyName"
            accepts={TEXT_VARIABLES}
            label={t('flows:core.executions.passkey.relyingPartyName.label')}
          >
            {({commit, label}) => (
              <DraftTextField
                labelPlacement="top"
                label={label}
                helperText={t('flows:core.executions.passkey.relyingPartyName.hint')}
                id="relying-party-name"
                value={currentRelyingPartyName}
                onCommit={commit}
                placeholder={t('flows:core.executions.passkey.relyingPartyName.placeholder')}
                fullWidth
                size="small"
              />
            )}
          </VariableBinding>
        </>
      )}
    </Stack>
  );
}

export default PasskeyProperties;
