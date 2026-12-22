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
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import CheckboxWithHint from './CheckboxWithHint';
import type {CommonResourcePropertiesPropsInterface} from './types';
import VariableBinding from './VariableBinding';
import {BOOLEAN_VARIABLES, TEXT_VARIABLES} from './variableBindingTypes';
import useResourceFieldError from '../../../../hooks/useResourceFieldError';
import PresentationDefinitionSelect from '../../PresentationDefinitionSelect';

/**
 * Properties editor for the OpenID4VP verifier executor: the presentation
 * definition (by handle) requested from the wallet, and whether holders without a
 * pre-existing local user are provisioned just-in-time.
 */
function OpenID4VPProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  const errorMessage: string = useResourceFieldError(resource?.id, 'data.properties.presentation_definition_id');

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('flows:core.executions.openid4vp.description')}
      </Typography>
      <VariableBinding
        resource={resource}
        onChange={onChange}
        propertyKey="presentation_definition_id"
        accepts={TEXT_VARIABLES}
        htmlFor="presentation_definition_id"
        label={t('verifiable-presentations:select.label')}
      >
        {({commit, value: stored}) => (
          <PresentationDefinitionSelect
            propertyKey="presentation_definition_id"
            value={(stored as string) ?? ''}
            onChange={(value: string) => commit(value)}
            errorMessage={errorMessage}
          />
        )}
      </VariableBinding>
      <VariableBinding
        inline
        resource={resource}
        onChange={onChange}
        propertyKey="allowAuthenticationWithoutLocalUser"
        accepts={BOOLEAN_VARIABLES}
        label={t(
          'flows:core.executions.openid4vp.allowAuthenticationWithoutLocalUser.label',
          'Allow authentication without a local user',
        )}
      >
        {({commit, label, value: stored}) => (
          <CheckboxWithHint
            checked={!!stored}
            onChange={commit}
            label={label}
            hint={t(
              'flows:core.executions.openid4vp.allowAuthenticationWithoutLocalUser.hint',
              'When enabled, a holder with no matching local user is provisioned just-in-time. When disabled, login requires an existing matching user.',
            )}
          />
        )}
      </VariableBinding>
    </Stack>
  );
}

export default OpenID4VPProperties;
