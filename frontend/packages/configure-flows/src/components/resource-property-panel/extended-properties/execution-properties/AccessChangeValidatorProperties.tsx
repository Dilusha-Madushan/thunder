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

import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {ACCESS_CHANGE_VALIDATOR_MODES} from './constants';
import ModeSelectorProperties from './ModeSelectorProperties';
import type {CommonResourcePropertiesPropsInterface} from './types';

/**
 * Configures which access change the validator node checks and plans revocation for.
 */
function AccessChangeValidatorProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  return (
    <ModeSelectorProperties
      resource={resource}
      onChange={onChange}
      modes={ACCESS_CHANGE_VALIDATOR_MODES}
      selectId="access-change-validator-mode-select"
      fallbackLabel="Access Change Validator"
      description={t(
        'flows:core.executions.accessChangeValidator.description',
        'Validate an access change and plan the revocation of the scopes it takes away, carried out by the executors that follow.',
      )}
      label={t('flows:core.executions.accessChangeValidator.mode.label', 'Mode')}
      placeholder={t('flows:core.executions.accessChangeValidator.mode.placeholder', 'Select a mode')}
    />
  );
}

export default AccessChangeValidatorProperties;
