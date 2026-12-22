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

import {useGetVerifiablePresentations} from '@thunderid/configure-verifiable-credentials';
import {useProjectScope} from '@thunderid/configure-projects';
import {MenuItem, TextField} from '@wso2/oxygen-ui';
import type {ChangeEvent, ReactElement} from 'react';
import {useTranslation} from 'react-i18next';

export interface PresentationDefinitionSelectProps {
  propertyKey: string;
  value: string;
  onChange: (value: string) => void;
  /**
   * Validation message for the bound property, or an empty string when it is valid.
   * @defaultValue ''
   */
  errorMessage?: string;
}

/**
 * A dropdown that lets a flow step pick a configured OpenID4VP presentation
 * definition (by handle) instead of typing a free-text id. Inside a project it offers the project's
 * definitions, since a deploy of the project carries only its own.
 */
export default function PresentationDefinitionSelect({
  propertyKey,
  value,
  onChange,
  errorMessage = '',
}: PresentationDefinitionSelectProps): ReactElement {
  const {t} = useTranslation();
  const {projectId} = useProjectScope();
  const {data, isLoading} = useGetVerifiablePresentations(projectId);
  const options = data ?? [];
  const hasError = !!errorMessage;

  return (
    <TextField
      labelPlacement="top"
      label={t('verifiable-presentations:select.label')}
      select
      fullWidth
      sx={{mb: 3}}
      id={propertyKey}
      value={value ?? ''}
      disabled={isLoading}
      error={hasError}
      helperText={hasError ? errorMessage : undefined}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      placeholder={t('verifiable-presentations:select.placeholder')}
    >
      {options.map((vp) => (
        <MenuItem key={vp.id} value={vp.handle}>
          {vp.name ?? vp.handle}
        </MenuItem>
      ))}
    </TextField>
  );
}
